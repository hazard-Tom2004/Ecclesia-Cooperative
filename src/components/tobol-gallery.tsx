"use client";

import { useState } from "react";
import { X } from "@/components/icons";

const flyers = [
  { src: "/tobol%20agrocare1.jpeg", alt: "Tobol Agrocare Limited services and contact details" },
  { src: "/tobol%20agrocare2.jpeg", alt: "Tobol Agrocare Limited agricultural products and services" },
];

export function TobolGallery() {
  const [selected, setSelected] = useState<(typeof flyers)[number] | null>(null);

  return <>
    <section className="tobol-section" aria-labelledby="tobol-title">
      <div className="tobol-heading"><span className="eyebrow">Partner spotlight</span><h2 id="tobol-title">Tobol Agrocare Limited</h2><p>Explore the partner’s agricultural products and services. Select a flyer to view it at full size.</p></div>
      <div className="tobol-flyer-grid">{flyers.map((flyer) => <button className="tobol-flyer" type="button" key={flyer.src} onClick={() => setSelected(flyer)} aria-label={`View full size: ${flyer.alt}`}><img src={flyer.src} alt={flyer.alt} loading="lazy" /><span>View flyer</span></button>)}</div>
    </section>
    {selected && <div className="tobol-lightbox" role="dialog" aria-modal="true" aria-label="Tobol Agrocare flyer preview" onClick={(event) => { if (event.target === event.currentTarget) setSelected(null); }} onKeyDown={(event) => { if (event.key === "Escape") setSelected(null); }}>
      <button className="tobol-lightbox-close" type="button" onClick={() => setSelected(null)} aria-label="Close flyer preview"><X size={22} /></button>
      <img src={selected.src} alt={selected.alt} />
      <a href={selected.src} target="_blank" rel="noreferrer">Open image in a new tab</a>
    </div>}
  </>;
}
