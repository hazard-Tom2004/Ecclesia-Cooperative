import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Handshake,
  Leaf,
  Play,
  Sprout,
} from "@/components/icons";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { HoverCard } from "@/components/motion-ui";
import "./activities.css";

export const metadata: Metadata = { title: "About Ecclesia" };

const focus = [
  {
    icon: Sprout,
    no: "01",
    title: "Crop production",
    tag: "GROWING FOOD & OPPORTUNITY",
    body: "Develop practical interests in food and fodder crops, market gardening, plantation crops and sustainable growing methods.",
  },
  {
    icon: BookOpen,
    no: "02",
    title: "Livestock & agricultural learning",
    tag: "KNOWLEDGE FOR THE WORK",
    body: "Explore livestock production and build knowledge through practical agricultural learning and shared experience.",
  },
  {
    icon: Handshake,
    no: "03",
    title: "Cooperation & processing",
    tag: "PROGRESS THROUGH PARTICIPATION",
    body: "Learn, work and share ideas together, while exploring how processing can add value to farm produce.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-image" />
        <div className="page-hero-wash" />
        <div className="container page-hero-content" data-reveal>
          <Eyebrow light>About Ecclesia</Eyebrow>
          <h1>
            Rooted in faith.
            <br />
            <em>Growing together.</em>
          </h1>
          <p>
            A Christian cooperative bringing people together around agriculture,
            practical learning and shared opportunity.
          </p>
        </div>
      </section>

      <nav className="about-jumpnav" aria-label="About page sections">
        <div className="container">
          <a href="#who-we-are">Who we are</a>
          <a href="#what-we-do">What we do</a>
          <a href="#how-we-work">How we work</a>
          <a href="#activities">Activities</a>
        </div>
      </nav>

      <section className="section-pad" id="who-we-are">
        <div className="container about-layout">
          <div data-reveal>
            <Eyebrow>Who we are</Eyebrow>
            <h2>
              Shared work.
              <br />
              <em>Shared possibility.</em>
            </h2>
          </div>
          <div className="about-prose" data-reveal>
            <p>
              Ecclesia Christian Agricultural Multipurpose Cooperative Society
              is an agriculture-focused cooperative built around a simple
              belief: people can achieve more when they learn and work together.
            </p>
            <p>
              We bring Nigerians together to build agricultural livelihoods
              through production, processing and training. By combining crops,
              forage and livestock, making productive use of farm by-products,
              and adding value to produce, members can develop skills and
              explore new opportunities.
            </p>
            <p>
              Our aim is to empower Nigerians to participate in agriculture and
              create wealth through shared knowledge, practical work and
              cooperative progress.
            </p>
            <ButtonLink href="/training">Explore training</ButtonLink>
          </div>
        </div>
      </section>

      <section className="focus-section section-pad" id="what-we-do">
        <div className="container">
          <div className="section-heading" data-reveal>
            <Eyebrow>What we do</Eyebrow>
            <h2>Agriculture with a shared purpose.</h2>
            <p>
              We connect agricultural production with learning, cooperation and
              opportunities to add value.
            </p>
          </div>
          <div className="service-list">
            {focus.map(({ icon: Icon, no, title, tag, body }) => (
              <HoverCard className="service-row" key={no}>
                <span className="service-no">{no}</span>
                <span className="service-icon">
                  <Icon size={24} />
                </span>
                <div>
                  <Eyebrow>{tag}</Eyebrow>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
                <Link
                  href="/training"
                  className="service-arrow"
                  aria-label={`Explore training in ${title}`}
                >
                  <ArrowUpRight size={20} />
                </Link>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad" id="how-we-work">
        <div className="container">
          <div className="service-approach" data-reveal>
            <div>
              <Eyebrow>How we work</Eyebrow>
              <h2>Start with a conversation.</h2>
              <p>
                Every member and community has different interests. Share what
                you hope to grow, learn or take part in, and we’ll help identify
                a practical next step.
              </p>
              <Link className="button button-dark" href="/contact">
                Contac Us <ArrowRight size={16} />
              </Link>
            </div>
            <ol>
              <li>
                <span>01</span>
                <p>
                  <strong>Share your interest</strong>Tell us which area of
                  agriculture or cooperative work matters to you.
                </p>
              </li>
              <li>
                <span>02</span>
                <p>
                  <strong>Explore together</strong>Review training and ways to
                  participate with the cooperative.
                </p>
              </li>
              <li>
                <span>03</span>
                <p>
                  <strong>Take the next step</strong>Connect with the team about
                  membership or a programme enquiry.
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="section-pad activities-feed" id="activities">
        <div className="container">
          <div className="activities-feed-heading" data-reveal>
            <div>
              <Eyebrow>From the cooperative</Eyebrow>
              <h2>Activities</h2>
            </div>
            <span>
              Video updates from Ecclesia’s agricultural and cooperative work.
            </span>
          </div>
          <article className="activity-post" data-reveal>
            <div className="activity-post-media">
              <video
                controls
                preload="metadata"
                playsInline
                aria-label="Farm activity video from Ecclesia Cooperative"
              >
                <source
                  src="/ecclesia-activities-feature.mp4"
                  type="video/mp4"
                />
                Your browser does not support embedded video.{" "}
                <a href="/ecclesia-activities-feature.mp4" download>
                  Download the video.
                </a>
              </video>
              <span className="activity-post-media-label">
                <Play size={13} /> FARM VIDEO
              </span>
            </div>
            <div className="activity-post-copy">
              <Eyebrow>Activity update</Eyebrow>
              <h3>Farm activities</h3>
              <p>
                Watch a video from the cooperative’s farm. New activity updates
                will be added to this section.
              </p>
              <a
                className="activity-download-link"
                href="/ecclesia-activities-feature.mp4"
                download
              >
                Download video <ArrowRight size={15} />
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="principles-section section-pad">
        <div className="container">
          <div className="section-heading" data-reveal>
            <Eyebrow>What guides us</Eyebrow>
            <h2>Grounded in what matters.</h2>
          </div>
          <div className="principle-grid">
            <article data-reveal>
              <Sprout />
              <h3>Stewardship</h3>
              <p>Care for the land, our work and the communities we share.</p>
            </article>
            <article data-reveal>
              <Leaf />
              <h3>Learning</h3>
              <p>
                Build useful knowledge that helps people take their next step.
              </p>
            </article>
            <article data-reveal>
              <Handshake />
              <h3>Cooperation</h3>
              <p>Make room for shared effort, support and collective growth.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="container about-cta-inner" data-reveal>
          <div>
            <Eyebrow light>Be part of the journey</Eyebrow>
            <h2>
              Let’s grow
              <br />
              <em>something together.</em>
            </h2>
          </div>
          <ButtonLink href="/membership" variant="light">
            Join the cooperative
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
