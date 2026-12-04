import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Sprout,
  Wheat,
  UsersRound,
  BookOpen,
  Handshake,
  Leaf,
} from "@/components/icons";
import { ButtonLink, Eyebrow, SectionHeading } from "@/components/ui";
import { HoverCard } from "@/components/motion-ui";

const focus = [
  {
    icon: Sprout,
    no: "01",
    title: "Integrated farming",
    body: "Bring crops, forage and livestock together, making better use of farm resources and by-products.",
  },
  {
    icon: BookOpen,
    no: "02",
    title: "Farm-to-market skills",
    body: "Build practical production skills and learn how processing can add value to agricultural products.",
  },
  {
    icon: Handshake,
    no: "03",
    title: "Agribusiness growth",
    body: "Explore enterprise planning, financial skills and cooperative support for a stronger farm business.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-media" />
        <div className="hero-wash" />
        <div className="hero-grain" />
        <div className="container hero-inner">
          <div className="hero-copy" data-reveal>
            <Eyebrow light>Agriculture · Cooperation · Community</Eyebrow>
            <h1>
              A stronger future
              <br />
              takes <em>all of us.</em>
            </h1>
            <p>
              We bring people together to learn, grow and create opportunity
              through agriculture.
            </p>
            <div className="hero-actions">
              <ButtonLink href="/membership" variant="light">
                Grow with us
              </ButtonLink>
              <Link className="hero-secondary" href="/about">
                Discover Ecclesia <ArrowRight size={16} />
              </Link>
            </div>
            <div className="hero-note">
              <span className="hero-note-line" /> A Christian agricultural
              cooperative in Nigeria
            </div>
          </div>
          <a
            className="hero-scroll"
            href="#welcome"
            aria-label="Scroll to discover"
          >
            <span>SCROLL TO DISCOVER</span>
            <ArrowDown size={15} />
          </a>
          <div className="hero-stamp">
            <span>
              GROWING
              <br />
              TOGETHER
            </span>
            <Leaf size={19} />
          </div>
        </div>
      </section>
      <section className="intro-section section-pad" id="welcome">
        <div className="container intro-layout">
          <div className="intro-side" data-reveal>
            <span className="intro-index">
              ECCLESIA <span>—</span> 01
            </span>
            <div className="intro-mark">
              <img src="/logo.jpg" alt="Ecclesia Cooperative emblem" />
            </div>
            <span className="intro-side-label">ROOTED IN COMMUNITY</span>
          </div>
          <div className="intro-copy" data-reveal>
            <Eyebrow>Who we are</Eyebrow>
            <h2>
              A place to <em>learn,</em>
              <br />
              work and grow.
            </h2>
            <p>
              Ecclesia Christian Agricultural Multipurpose Cooperative Society
              brings Nigerians together to build opportunity through
              agriculture. We support practical production, from crops and
              livestock to the skills that make farms productive.
            </p>
            <p>
              Our focus continues beyond the farm: training helps people develop
              useful knowledge, while processing turns produce into products
              with added value. Through shared learning and cooperative
              participation, we aim to empower Nigerians to grow sustainable
              agricultural livelihoods.
            </p>
            <ButtonLink href="/about">Get to know us</ButtonLink>
          </div>
        </div>
      </section>
      <section className="focus-section section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="What brings us together"
            title="Agriculture with a shared purpose."
            body="We connect practical agricultural interests with learning, cooperation and opportunities to take part."
          />
          <div className="focus-grid">
            {focus.map(({ icon: Icon, no, title, body }) => (
              <HoverCard className="focus-card" key={no}>
                <div className="focus-top">
                  <span className="focus-number">{no} / 03</span>
                  <span className="focus-icon">
                    <Icon size={19} />
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
                <span className="card-rule" />
              </HoverCard>
            ))}
          </div>
        </div>
      </section>
      <section className="learning-section">
        <div className="learning-photo" />
        <div className="learning-shade" />
        <div className="container learning-inner">
          <div className="learning-copy" data-reveal>
            <Eyebrow light>From knowledge to opportunity</Eyebrow>
            <h2>
              Grow your skills.
              <br />
              Explore what’s <em>possible.</em>
            </h2>
            <p>
              Whether your interests are in crop production, livestock or
              cooperative development, learning and shared experience can help
              you take a practical next step.
            </p>
            <ButtonLink href="/training" variant="light">
              Explore training
            </ButtonLink>
          </div>
          <div className="learning-aside" data-reveal>
            <span>
              GROWING
              <br />
              TOGETHER
            </span>
            <Wheat size={23} />
          </div>
        </div>
      </section>
      <section className="path-section section-pad">
        <div className="container path-layout">
          <div data-reveal>
            <Eyebrow>Your next step</Eyebrow>
            <h2>
              Bring your interest.
              <br />
              <em>Let’s grow from there.</em>
            </h2>
            <p>
              Learn about Ecclesia, explore the proposed training, or get in
              touch with the cooperative.
            </p>
            <ButtonLink href="/membership">Join the cooperative</ButtonLink>
          </div>
        </div>
      </section>
      <section className="closing-band">
        <div className="container closing-inner" data-reveal>
          <div>
            <Eyebrow light>Come grow with us</Eyebrow>
            <h2>
              Better futures start
              <br />
              with <em>working together.</em>
            </h2>
          </div>
          <ButtonLink href="/membership" variant="light">
            Explore membership
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
