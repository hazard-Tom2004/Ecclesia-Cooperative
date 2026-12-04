import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui";
import { TrainingCatalog } from "@/components/training-catalog";
import "../training.css";

export const metadata: Metadata = { title: "Training" };

export default function TrainingPage() {
  return <>
    <section className="page-hero"><div className="page-hero-image page-hero-image-field" /><div className="page-hero-wash" /><div className="container page-hero-content" data-reveal><Eyebrow light>Training</Eyebrow><h1>Learn by doing.<br /><em>Grow with purpose.</em></h1><p>Explore the proposed training pathways, practical modules and full scheme proposal.</p></div></section>
    <TrainingCatalog />
    <section className="simple-cta"><div className="container simple-cta-inner" data-reveal><div><Eyebrow light>Training enquiries</Eyebrow><h2>Ready to ask a question?</h2><p>Contact Ecclesia to confirm programme details and availability.</p></div><a className="button button-light" href="/contact">Contact Ecclesia</a></div></section>
  </>;
}
