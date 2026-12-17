import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui";
import { TobolGallery } from "@/components/tobol-gallery";
import reginaldProfile from "@/content/reginald-profile.json";
import "./partnership.css";

export const metadata: Metadata = { title: "Partnership" };

const kennethProfile = `Email: osanebik@gmail.com
No: 08156294247, 08027614579
Profile of Kenneth Osanebi | 08027614579 - FPMA, FECB, FCE, MREI

Kenneth Otuniya Osanebi is a seasoned professional with more than twenty-five years of experience across engineering, education, banking, agribusiness, project management, and warehouse operations. Kenneth Osanebi is a Mechanical Engineer by training, having graduated from Lagos State University in 1994. He has consistently demonstrated expertise in risk control, agribusiness finance, project monitoring, inventory management, and strategic operations, earning recognition for his leadership in diverse industries.

Kenneth’s career includes several senior leadership roles in the financial services and agricultural development sectors. Between 2017 and 2020, he served as the Oyo State Head of the Nigeria Incentive-Based Risk Sharing System for Agricultural Lending (NIRSAL Plc), a Central Bank of Nigeria (CBN)-established institution focused on promoting agricultural financing and mitigating risks in agricultural lending. In this capacity, he contributed to advancing agricultural finance, investment facilitation, risk sharing, and the development of sustainable agricultural value chains.

He subsequently held senior positions at Heritage Bank Plc, where he served as Head of Agribusiness, Natural Resources and Project Development, and later as Head of the Remedial Asset Management Group. In these roles, he provided strategic oversight for agricultural financing and asset recovery, contributing to the strengthening of the bank’s loan portfolio and operational resilience.

Beyond his institutional and banking experience, Kenneth has played pivotal roles in agricultural development initiatives, providing monitoring and evaluation services for projects covering more than 150,000 hectares across multiple agricultural value chains in Nigeria. He also led a team that successfully coordinated agricultural aggregation activities across fourteen Northern states during the 2021/2022 dry-season wheat cultivation programme, overseeing operations covering more than 70,000 hectares of farmland.

His experience demonstrates a strong combination of agricultural finance, project management, investment facilitation, risk management, and largescale agribusiness development. Kenneth’s professional standing is reinforced by his recognition as a Fellow of leading institutions in export, management, and economics, as well as his membership in distinguished international and local professional bodies, including the American Society of Agricultural Consultants (ASAC), United States of America, and the Royal Academy of Engineering, United Kingdom. His professional affiliations span renewable energy, agricultural consultancy, banking, risk management, internal auditing, and agricultural extension. His career reflects a unique blend of technical expertise, financial acumen, and strategic leadership, positioning him as a trusted manager, consultant, and advisor in both corporate and agribusiness environments.

Professional Consultancy Services

Beyond his corporate and institutional leadership experience, Kenneth Osanebi provides professional consultancy services to individuals, businesses, investors, development institutions, and organizations across various sectors. His areas of consultancy include:

1. Business Planning and Development.
2. Fund Facilitation and Administration.
3. Project Management and Implementation.
4. Project Monitoring and Evaluation (M&E).
5. Agricultural Produce Aggregation.
6. Farmers' Aggregation and Coordination.
7. Agricultural Investment Facilitation and Value Chain Development.
8. Agricultural Finance and Enterprise Development.
9. Training and capacity building
10. Farmer–Processor–Exporter Linkage and Market Access Facilitation`;

const juwaldaProfile = `JUWALDA MULTI-SERVICES LIMITED
Founder: Damilola Naomi Olawale

Juwalda@yahoo.com
08185054319
08130305588

She is an entrepreneur, businesswoman, and business strategist with a passion for business development, innovation, and value creation. She is the founder of Juwalda Multi-Services Limited, a diversified business with interests in agricultural produce and foodstuff supplies, groceries, frozen foods, market sourcing and procurement, catering, grills, and general merchandise.

The company provides agricultural produce and foodstuff sourcing, product procurement, grocery supplies, personal shopping assistance, and other related services, with a commitment to quality, affordability, reliability, and customer satisfaction.

Through its public-facing brand, Everything Juwalda, the business continues to explore opportunities, build strategic partnerships, and provide practical solutions that meet the needs of individuals and businesses.

Our Philosophy:  God First, Service Always.`;

function profileParagraphs(text: string) {
  return text.split(/\n+/).map((line) => line.trim()).filter(Boolean);
}

function ProfileText({ text }: { text: string }) {
  return <div className="partner-profile-text">{profileParagraphs(text).map((line, index) => {
    const heading = line === line.toUpperCase() || line === "Professional Consultancy Services" || line.startsWith("Our Philosophy:");
    return heading ? <h3 key={index}>{line}</h3> : <p key={index}>{line}</p>;
  })}</div>;
}

export default function PartnershipPage() {
  return <>
    <section className="page-hero"><div className="page-hero-image page-hero-image-contact" /><div className="page-hero-wash" /><div className="container page-hero-content" data-reveal><Eyebrow light>Partnership</Eyebrow><h1>Strong work.<br /><em>Shared impact.</em></h1><p>Meet the professional partners supporting Ecclesia’s agricultural and community development.</p></div></section>
    <section className="section-pad partnership-section"><div className="container">
      <div className="partnership-intro" data-reveal><Eyebrow>Our partners</Eyebrow><h2>Experience that helps<br /><em>ideas grow.</em></h2><p>Open each profile to read the full professional background and areas of expertise.</p></div>
      <div className="partner-grid">
        <details className="partner-card" data-reveal>
          <summary><span className="partner-avatar" aria-hidden="true">CU</span><span className="partner-summary-copy"><small>PRINCIPAL PARTNER · LEGAL</small><strong>Reginald ‘Chuko Umeike</strong><span>Barrister and Solicitor · Ibadan, Oyo State</span></span><span className="partner-expand" aria-hidden="true">+</span></summary>
          <ProfileText text={reginaldProfile} />
        </details>
        <details className="partner-card" data-reveal>
          <summary><span className="partner-avatar partner-avatar-gold" aria-hidden="true">KO</span><span className="partner-summary-copy"><small>AGRIBUSINESS · PROJECT CONSULTANCY</small><strong>Kenneth Otuniya Osanebi</strong><span>osanebik@gmail.com · 08156294247 · 08027614579</span><span>FPMA, FECB, FCE, MREI</span></span><span className="partner-expand" aria-hidden="true">+</span></summary>
          <ProfileText text={kennethProfile} />
        </details>
        <details className="partner-card" data-reveal>
          <summary><span className="partner-avatar partner-avatar-gold" aria-hidden="true">DN</span><span className="partner-summary-copy"><small>FOUNDER · AGRICULTURE &amp; FOOD SERVICES</small><strong>Damilola Naomi Olawale</strong><span>Juwalda Multi-Services Limited · Everything Juwalda</span></span><span className="partner-expand" aria-hidden="true">+</span></summary>
          <ProfileText text={juwaldaProfile} />
        </details>
      </div>
      <TobolGallery />
      <div className="partnership-contact" data-reveal><Eyebrow>Work with us</Eyebrow><h2>Do you want to partner with us?</h2><p>Contact us to discuss how we can work together.</p><a href="mailto:ecclesiacooperative01@gmail.com?subject=Partnership%20enquiry">ecclesiacooperative01@gmail.com</a></div>
    </div></section>
  </>;
}
