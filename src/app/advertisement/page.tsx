import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui";

export const metadata: Metadata = { title: "Advertisement" };

export default function AdvertisementPage() {
  return <>
    <section className="page-hero"><div className="page-hero-image page-hero-image-field" /><div className="page-hero-wash" /><div className="container page-hero-content" data-reveal><Eyebrow light>Advertisement</Eyebrow><h1>Notices and<br /><em>opportunities.</em></h1><p>Adverts from Ecclesia and our partners will be shared here.</p></div></section>
    <section className="section-pad"><div className="container" style={{ textAlign: "center" }} data-reveal><Eyebrow>Updates</Eyebrow><h2 style={{ color: "var(--deep)", fontSize: "clamp(2.4rem, 6vw, 4.5rem)", margin: "18px 0" }}>Coming Soon</h2><p style={{ color: "var(--muted)", fontSize: "1.08rem" }}>Check back for announcements and advertisements.</p></div></section>
  </>;
}
