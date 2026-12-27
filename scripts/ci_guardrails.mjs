import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const FORBIDDEN_DIRS = new Set([
  "node_modules",
  ".next",
  "dist",
  "out",
  ".vercel",
]);

const ALLOWED_ENV_FILES = new Set([".env.example", ".env.sample"]);
const FORBIDDEN_ENV_FILES = new Set([".env", ".env.local", ".env.production"]);

const BINARY_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".gif",
  ".ico",
  ".woff",
  ".woff2",
  ".ttf",
  ".mp3",
  ".wav",
  ".ogg",
  ".glb",
  ".gltf",
  ".pdf",
  ".zip",
]);

const SECRET_PATTERNS = [
  { name: "GitHub personal access token", regex: /ghp_[A-Za-z0-9]{20,}/ },
  { name: "GitHub fine-grained PAT", regex: /github_pat_[A-Za-z0-9_]{20,}/ },
  { name: "OpenAI project API key", regex: /sk-proj-[A-Za-z0-9_-]{20,}/ },
  { name: "Google API key", regex: /AIzaSy[A-Za-z0-9_-]{20,}/ },
  { name: "AWS access key ID", regex: /AKIA[0-9A-Z]{16}/ },
  {
    name: "Private key block",
    regex: /-----BEGIN (RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/,
  },
];

const REQUIRED_GITIGNORE_RULES = ["node_modules", "dist", ".vercel"];

function getTrackedFiles() {
  return execFileSync("git", ["ls-files", "-z"], {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  })
    .split("\0")
    .filter(Boolean);
}

function checkForbiddenPath(filePath) {
  const normalized = filePath.replace(/\\/g, "/");
  const segments = normalized.split("/");
  const baseName = segments[segments.length - 1];

  for (let i = 0; i < segments.length - 1; i += 1) {
    if (FORBIDDEN_DIRS.has(segments[i])) {
      return `tracked file under forbidden directory "${segments[i]}/"`;
    }
  }

  if (FORBIDDEN_DIRS.has(baseName)) {
    return `tracked forbidden path "${baseName}"`;
  }

  if (!ALLOWED_ENV_FILES.has(baseName) && FORBIDDEN_ENV_FILES.has(baseName)) {
    return `tracked forbidden env file "${baseName}"`;
  }

  return null;
}

function shouldSkipSecretScan(filePath) {
  const normalized = filePath.replace(/\\/g, "/");
  const segments = normalized.split("/");
  const baseName = segments[segments.length - 1];

  if (baseName === "package-lock.json") {
    return true;
  }

  if (segments.slice(0, -1).includes("vendor")) {
    return true;
  }

  const ext = path.extname(baseName).toLowerCase();
  if (BINARY_EXTENSIONS.has(ext)) {
    return true;
  }

  return false;
}

function normalizeGitignoreEntry(line) {
  return line
    .replace(/^(?:\*\*\/|\/)+/, "")
    .replace(/(?:\/\*\*|\/\*|\/)+$/, "");
}

function checkGitignore(violations) {
  const gitignorePath = ".gitignore";
  if (!fs.existsSync(gitignorePath)) {
    violations.push({
      file: gitignorePath,
      reason: "missing .gitignore file",
    });
    return;
  }

  const content = fs.readFileSync(gitignorePath, "utf8");
  const rules = content
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith("#") && !line.startsWith("!"));

  const normalizedRules = new Set(rules.map(normalizeGitignoreEntry));

  for (const required of REQUIRED_GITIGNORE_RULES) {
    if (!normalizedRules.has(required)) {
      violations.push({
        file: gitignorePath,
        reason: `missing ignore rule covering "${required}"`,
      });
    }
  }
}

function main() {
  const violations = [];
  const trackedFiles = getTrackedFiles();
  let scannedCount = 0;

  for (const filePath of trackedFiles) {
    const pathViolation = checkForbiddenPath(filePath);
    if (pathViolation) {
      violations.push({ file: filePath, reason: pathViolation });
      continue;
    }

    if (shouldSkipSecretScan(filePath) || !fs.existsSync(filePath)) {
      continue;
    }

    const stat = fs.statSync(filePath);
    if (!stat.isFile()) {
      continue;
    }

    const raw = fs.readFileSync(filePath);
    if (raw.includes(0)) {
      continue;
    }

    scannedCount += 1;
    const text = raw.toString("utf8");

    for (const pattern of SECRET_PATTERNS) {
      if (pattern.regex.test(text)) {
        violations.push({
          file: filePath,
          reason: `potential leaked secret (${pattern.name})`,
        });
      }
    }
  }

  checkGitignore(violations);

  if (violations.length > 0) {
    console.error(`CI guardrails FAILED (${violations.length} violation(s)):`);
    for (const v of violations) {
      console.error(`- ${v.file}: ${v.reason}`);
    }
    process.exit(1);
  }

  console.log(
    `CI guardrails PASS: ${trackedFiles.length} tracked files checked, ${scannedCount} text files scanned, .gitignore rules verified.`
  );
}

main();
