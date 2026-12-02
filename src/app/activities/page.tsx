import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, Play } from "@/components/icons";
import { Eyebrow } from "@/components/ui";
import "./activities.css";

export const metadata: Metadata = {
  title: "Our Activities",
  description: "Updates, videos and stories from Ecclesia Cooperative’s agricultural and community activities.",
};

export default function ActivitiesPage() {
  return <>
    <section className="page-hero activities-hero"><div className="page-hero-image page-hero-image-field" /><div className="page-hero-wash" /><div className="container page-hero-content" data-reveal><Eyebrow light>Life at Ecclesia</Eyebrow><h1>Updates on<br /><em>our activities.</em></h1><p>Videos, photographs and stories from our agricultural learning and cooperative community.</p><a className="activities-scroll-link" href="#latest-update">See the latest update <ArrowDown size={16} /></a></div></section>
    <section className="section-pad activities-feed" id="latest-update"><div className="container"><div className="activities-feed-heading" data-reveal><div><Eyebrow>From the cooperative</Eyebrow><h2>Latest activity</h2></div><span>Updates on production, processing, training and community life.</span></div>
      <article className="activity-post" data-reveal>
        <div className="activity-post-media"><video controls preload="metadata" playsInline aria-label="Video update from Ecclesia Cooperative"><source src="/ecclesia-activities-feature.mp4" type="video/mp4" />Your browser does not support embedded video. <a href="/ecclesia-activities-feature.mp4" download>Download the video.</a></video><span className="activity-post-media-label"><Play size={13} /> VIDEO UPDATE</span></div>
        <div className="activity-post-copy"><Eyebrow>Featured activity</Eyebrow><h3>Ecclesia Cooperative in action</h3><p>A video update from the cooperative. Check back for more stories, photographs and activity highlights.</p><a className="activity-download-link" href="/ecclesia-activities-feature.mp4" download>Download video <ArrowDown size={15} /></a></div>
      </article>
      <div className="activities-coming" data-reveal><span className="activities-coming-mark"><ArrowUpRight size={19} /></span><div><strong>More updates are on the way</strong><p>New activity stories will appear here as they are shared by the cooperative.</p></div></div>
    </div></section>
  </>;
}
