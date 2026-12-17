import type { Metadata } from "next";
import { Handshake } from "@/components/icons";
import { CooperativeRegistrationForm } from "@/components/cooperative-registration-form";
import { Eyebrow } from "@/components/ui";
import "../membership.css";

export const metadata: Metadata = { title: "Membership" };

export default function MembershipPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-image page-hero-image-member" />
        <div className="page-hero-wash" />
        <div className="container page-hero-content" data-reveal>
          <Eyebrow light>Membership</Eyebrow>
          <h1>
            Grow with
            <br />
            <em>one another.</em>
          </h1>
          <p>
            Join a cooperative community sharing knowledge, practical
            opportunity and progress through agriculture.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container">
          <div className="membership-application-layout">
            <aside className="membership-intro-panel" data-reveal>
              <span className="membership-symbol">
                <Handshake size={26} />
              </span>
              <Eyebrow>Cooperative membership</Eyebrow>
              <h2>
                Good things
                <br />
                <em>grow together.</em>
              </h2>
              <p>
                Membership brings people together through shared agricultural
                interests, learning and cooperative progress.
              </p>
              <p>
                The registration asks for your contact and personal details,
                education and work experience, next-of-kin and guarantor
                details, and a recent passport photograph.
              </p>
              <div className="application-contact">
                <strong>Registration form</strong>
                <span>Fields marked * are required.</span>
                <span>Job experience and hobbies are optional.</span>
              </div>
            </aside>
            <section className="application-panel" data-reveal>
              <div className="application-heading">
                <Eyebrow>Cooperative registration</Eyebrow>
                <h2>Register with Ecclesia.</h2>
                <p>
                  Complete each required field and attach your passport
                  photograph.
                </p>
              </div>
              <CooperativeRegistrationForm />
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
