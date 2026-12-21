import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui";
import { listAdvertisementAssets } from "@/lib/cloudinary";
import "./advertisement.css";

export const metadata: Metadata = { title: "Advertisement" };
export const dynamic = "force-dynamic";

export default async function AdvertisementPage() {
  const advertisements = await listAdvertisementAssets().catch(() => null);

  return <>
    <section className="page-hero"><div className="page-hero-image page-hero-image-field" /><div className="page-hero-wash" /><div className="container page-hero-content" data-reveal><Eyebrow light>Advertisement</Eyebrow><h1>Notices and<br /><em>opportunities.</em></h1><p>Adverts from Ecclesia and our partners.</p></div></section>
    <section className="section-pad advertisement-section"><div className="container">
      <div className="advertisement-heading" data-reveal><Eyebrow>Flyer gallery</Eyebrow><h2>From our partners<br /><em>and community.</em></h2><p>Select a flyer to open the full image.</p></div>
      {advertisements === null ? <div className="advertisement-empty" role="status"><h3>Flyers unavailable</h3><p>Please try again later.</p></div> : advertisements.length ? <div className="advertisement-grid">{advertisements.map((advertisement) => <a className="advertisement-image-card" href={advertisement.secureUrl} target="_blank" rel="noreferrer" key={advertisement.publicId}><img src={advertisement.secureUrl} alt={`Advertisement flyer: ${advertisement.publicId.split("/").pop()}`} loading="lazy" /><span>Open full image <strong aria-hidden="true">↗</strong></span></a>)}</div> : <div className="advertisement-empty" data-reveal><h3>Coming Soon</h3><p>New advertisements will be shared here.</p></div>}
    </div></section>
  </>;
}
