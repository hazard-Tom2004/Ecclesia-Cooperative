import type { Metadata } from "next";
import { ArrowDown, Play } from "@/components/icons";
import { MembershipForm } from "@/components/membership-form";
import { Eyebrow } from "@/components/ui";
import proposalPages from "@/content/training-proposal.json";
import "../training.css";
import "./training-content.css";
import "../membership.css";

export const metadata: Metadata = { title: "Training" };

function paragraphsFromPage(page: string) {
  return page
    .split(/\n\s*\n/)
    .map((block) => block.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

export default function TrainingPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-image page-hero-image-field" />
        <div className="page-hero-wash" />
        <div className="container page-hero-content" data-reveal>
          <Eyebrow light>Training</Eyebrow>
          <h1>
            Learn by doing.
            <br />
            <em>Grow with purpose.</em>
          </h1>
          <p>
            Practical agricultural skills for enterprise creation and economic
            empowerment.
          </p>
        </div>
      </section>

      <section
        className="section-pad training-video-section"
        aria-labelledby="training-video-title"
      >
        <div className="container">
          <div className="training-section-heading" data-reveal>
            <Eyebrow>On the farm</Eyebrow>
            <h2 id="training-video-title">Activities</h2>
            <p>A look at practical work and learning at the farm.</p>
          </div>
          <div className="training-feature-video" data-reveal>
            <video
              controls
              preload="metadata"
              playsInline
              aria-label="Ecclesia farm activity video"
            >
              <source src="/ecclesia-activities-feature.mp4" type="video/mp4" />
              Your browser does not support embedded video.
            </video>
            <span>
              <Play size={14} /> FARM ACTIVITIES
            </span>
          </div>
        </div>
      </section>

      <section
        className="section-pad training-proposal"
        aria-labelledby="proposal-title"
      >
        <div className="container">
          <div className="training-section-heading" data-reveal>
            <Eyebrow>Practical Training Proposal</Eyebrow>
            <h2 id="proposal-title">
              Animal Production and Processing Vocational Training Scheme
            </h2>
            <p>
              Department of Animal Science, University of Ibadan, in partnership
              with Ecclesia Christian Agricultural Farmers Multipurpose
              Cooperative Society Limited.
            </p>
          </div>
          <div className="proposal-document">
            {proposalPages.map((page, index) => (
              <article className="proposal-page" key={index} data-reveal>
                {paragraphsFromPage(page).map((paragraph, paragraphIndex) => {
                  const heading =
                    paragraph.length < 100 &&
                    paragraph === paragraph.toUpperCase() &&
                    /[A-Z]/.test(paragraph);
                  return heading ? (
                    <h3 key={paragraphIndex}>{paragraph}</h3>
                  ) : (
                    <p key={paragraphIndex}>{paragraph}</p>
                  );
                })}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad" id="application">
        <div className="container">
          <div className="application-download-panel" data-reveal>
            <span className="application-download-icon">
              <ArrowDown size={20} />
            </span>
            <div className="application-download-copy">
              <Eyebrow>Training application</Eyebrow>
              <h2>Download the official form</h2>
              <p>
                Complete the Word form and email it with your passport photo and
                proof of payment to{" "}
                <a href="mailto:ecclesiacooperative01@gmail.com?subject=Ecclesia%20Training%20Application">
                  ecclesiacooperative01@gmail.com
                </a>
                .
              </p>
            </div>
            <a
              className="button button-dark application-download-button"
              href="/ECCLESIA-membership-application-form.docx"
              download
            >
              Download application form <ArrowDown size={17} />
            </a>
          </div>
          <div
            className="application-panel training-application-panel"
            data-reveal
          >
            <div className="application-heading">
              <Eyebrow>Online application</Eyebrow>
              <h2>Tell us about yourself.</h2>
              <p>
                Complete the training application and the cooperative team will
                follow up with you.
              </p>
            </div>
            <MembershipForm />
          </div>
        </div>
      </section>
    </>
  );
}
