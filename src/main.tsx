import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CircleDollarSign,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import "./styles.css";

type Supplier = {
  name: string;
  location: string;
  fit: string;
  ranges: string[];
  notes: string;
  source: string;
  sourceLabel: string;
  status?: string;
};

const suppliers: Supplier[] = [
  {
    name: "Eliza's Lighting",
    location: "South Nowra",
    fit: "Best local lighting-first option",
    ranges: ["Wall lights", "Vanity lights", "Bathroom 3-in-1", "Contemporary and classic fittings"],
    notes:
      "Family-run Shoalhaven lighting store with in-store and in-home consultation. Their site currently flags a closing down sale, so confirm availability before planning around a specific range.",
    source: "https://elizaslighting.com.au/pages/about-us",
    sourceLabel: "Eliza's about page",
    status: "Dedicated lighting showroom",
  },
  {
    name: "Beacon Lighting",
    location: "Shellharbour",
    fit: "Best range depth and click-and-collect",
    ranges: ["Bathroom wall and vanity lights", "IP-rated bathroom lights", "Chameleon customisable sconces", "Mirrors with lights"],
    notes:
      "The Shellharbour store offers click and collect, in-store advice, preferred electricians and design services. The Chameleon tall wall sconce is IP44, 320 lumens and available across metal finishes.",
    source: "https://www.beaconlighting.com.au/chameleon-led-tall-wall-sconce-only-in-chrome",
    sourceLabel: "Beacon Chameleon sconce",
    status: "Large specialist retailer",
  },
  {
    name: "Tradelink",
    location: "Nowra",
    fit: "Best bathroom showroom add-on",
    ranges: ["Bathroom accessories", "Mirrors and cabinets", "Vanities", "Raymor, Methven, Nero, Timberline, Decina and more"],
    notes:
      "A practical stop when the sconce decision has to coordinate with tapware, vanity, mirror cabinet and hardware finishes. The Nowra showroom supports in-store and virtual consultations.",
    source: "https://tradelink.com.au/store-finder/nsw/nowra/",
    sourceLabel: "Tradelink Nowra",
    status: "Bathroom and trade showroom",
  },
  {
    name: "Reece",
    location: "South Nowra / North Wollongong",
    fit: "Best for mirror-led alternatives",
    ranges: ["LED mirrors", "Kado, Mizu, Posh, Caroma, Roca, GROHE", "Bathroom consultations", "Vanities and tapware"],
    notes:
      "Reece is stronger for bathroom specification than decorative sconces. Use it to compare LED mirrors, mirror cabinets and finish families before committing to side sconces.",
    source: "https://www.reece.com.au/product/kado-aspect-soft-rectangle-veil-led-mirror-31315",
    sourceLabel: "Reece Kado Aspect LED mirror",
    status: "Bathroom specification supplier",
  },
  {
    name: "Highgrove Bathrooms",
    location: "Warrawong",
    fit: "Best renovation package stop",
    ranges: ["Vanities", "Vanity tops", "Mirrors", "Bathroom fittings", "Shower and tapware ranges"],
    notes:
      "Good for checking whether a lit mirror or a coordinated vanity package reduces the need for separate sconces. The Wollongong showroom has in-store shopping, pickup and delivery.",
    source: "https://www.highgrovebathrooms.com.au/stores/new-south-wales/highgrove-bathrooms-wollongong",
    sourceLabel: "Highgrove Wollongong",
    status: "Bathroom showroom",
  },
  {
    name: "CJ's Bathroom Supplies",
    location: "Bodalla / Eurobodalla",
    fit: "Best Far South Coast stop",
    ranges: ["LED mirrors", "Shaving cabinets", "Custom timber vanities", "Basins and rustic bathroom pieces"],
    notes:
      "Useful for Eurobodalla projects where the wall light has to work with timber slab vanities or a more rustic coastal bathroom scheme.",
    source: "https://www.cjbathroomsupplies.com.au/",
    sourceLabel: "CJ's Bathroom Supplies",
    status: "Independent bathroom supplier",
  },
  {
    name: "Bunnings",
    location: "Nowra, Wollongong, Shellharbour",
    fit: "Best budget and quick pickup",
    ranges: ["Interior wall lights", "Vanity lights", "Brilliant Soho vanity lights", "Bathroom lighting advice"],
    notes:
      "Good for budget fittings and fast replacement projects. Use caution in wet zones: check IP rating, fitting location, and electrician advice before purchase.",
    source: "https://www.bunnings.com.au/products/by-products/lighting/indoor-lighting/wall-lights",
    sourceLabel: "Bunnings wall lights",
    status: "Budget and hardware retail",
  },
];

const priorities = [
  "For a classic sconce beside a mirror, start with Eliza's if stock is still available, then Beacon Shellharbour for broader range depth.",
  "For a sleek modern bathroom, compare Beacon IP-rated wall lights against Reece or Highgrove LED mirrors before choosing separate side sconces.",
  "For coastal homes near salt air, ask for IP rating, fitting material, finish warranty and whether the fitting is suitable for the chosen bathroom zone.",
  "For full renovations, take vanity, mirror, tapware and tile samples into the showroom so brass, chrome, black or brushed finishes can be checked together.",
];

function App() {
  return (
    <main>
      <section className="hero">
        <div className="heroImage" aria-hidden="true" />
        <div className="heroContent">
          <p className="eyebrow">NSW South Coast sourcing guide</p>
          <h1>Bathroom wall sconces, vanity lights and lit mirror suppliers</h1>
          <p className="intro">
            A practical shortlist for sourcing bathroom wall lighting from Shoalhaven through the Illawarra and down to Eurobodalla.
          </p>
          <div className="heroActions">
            <a href="#suppliers" className="button primary">
              <Search size={18} /> Compare suppliers
            </a>
            <a href="#method" className="button secondary">
              <SlidersHorizontal size={18} /> Sourcing method
            </a>
          </div>
        </div>
      </section>

      <section className="summaryBand">
        <div className="metric">
          <strong>7</strong>
          <span>supplier options</span>
        </div>
        <div className="metric">
          <strong>3</strong>
          <span>core regions: Shoalhaven, Illawarra, Eurobodalla</span>
        </div>
        <div className="metric">
          <strong>IP44+</strong>
          <span>target rating for splash-prone vanity zones</span>
        </div>
      </section>

      <section id="suppliers" className="section">
        <div className="sectionHeading">
          <p className="eyebrow">Supplier shortlist</p>
          <h2>Where to look first</h2>
        </div>
        <div className="supplierGrid">
          {suppliers.map((supplier) => (
            <article className="supplierCard" key={supplier.name}>
              <div className="cardTop">
                <span className="status">{supplier.status}</span>
                <a href={supplier.source} aria-label={`Open source for ${supplier.name}`}>
                  <ArrowUpRight size={18} />
                </a>
              </div>
              <h3>{supplier.name}</h3>
              <p className="location">
                <MapPin size={16} /> {supplier.location}
              </p>
              <p className="fit">{supplier.fit}</p>
              <ul className="rangeList">
                {supplier.ranges.map((range) => (
                  <li key={range}>{range}</li>
                ))}
              </ul>
              <p className="notes">{supplier.notes}</p>
              <a className="source" href={supplier.source}>
                Source: {supplier.sourceLabel}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="method" className="section method">
        <div className="sectionHeading">
          <p className="eyebrow">How to source</p>
          <h2>A short buying path</h2>
        </div>
        <div className="methodGrid">
          <div className="methodItem">
            <BadgeCheck />
            <h3>Confirm bathroom zone</h3>
            <p>Ask the electrician where the fitting will sit relative to shower, bath and basin splash areas before selecting a non-rated decorative wall light.</p>
          </div>
          <div className="methodItem">
            <CircleDollarSign />
            <h3>Set the finish family</h3>
            <p>Match sconces to tapware and cabinet pulls first. Brass, chrome, black and brushed nickel vary sharply between brands.</p>
          </div>
          <div className="methodItem">
            <ShieldCheck />
            <h3>Check coastal durability</h3>
            <p>For homes close to salt air, prioritise rated bathroom products, replaceable lamps, warranty clarity and finishes that can handle humidity.</p>
          </div>
          <div className="methodItem">
            <Building2 />
            <h3>Coordinate with the showroom</h3>
            <p>Use bathroom suppliers for the vanity and mirror package, then lighting specialists for the decorative wall light choice.</p>
          </div>
        </div>
      </section>

      <section className="recommendation">
        <div>
          <p className="eyebrow">Recommended route</p>
          <h2>Fastest path to a strong shortlist</h2>
        </div>
        <ol>
          {priorities.map((priority) => (
            <li key={priority}>{priority}</li>
          ))}
        </ol>
      </section>

      <section className="section citations">
        <div className="sectionHeading">
          <p className="eyebrow">Research base</p>
          <h2>Sources checked</h2>
        </div>
        <div className="citationList">
          {suppliers.map((supplier) => (
            <a href={supplier.source} key={supplier.name}>
              <Sparkles size={16} />
              <span>{supplier.sourceLabel}</span>
            </a>
          ))}
          <a href="https://www.beaconlighting.com.au/storelocator/beacon-lighting-shellharbour">
            <Sparkles size={16} />
            <span>Beacon Shellharbour store page</span>
          </a>
          <a href="https://www.reece.com.au/">
            <Sparkles size={16} />
            <span>Reece bathroom brands and services</span>
          </a>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
