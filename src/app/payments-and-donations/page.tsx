import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui";
import "./payments.css";

export const metadata: Metadata = { title: "Payments and Donations" };

export default function PaymentsPage() {
  return <>
    <section className="page-hero"><div className="page-hero-image page-hero-image-field" /><div className="page-hero-wash" /><div className="container page-hero-content" data-reveal><Eyebrow light>Payments and Donations</Eyebrow><h1>For training fees<br /><em>and donations</em></h1><p>Use the cooperative’s official bank account for all payments.</p></div></section>
    <section className="section-pad payments-section"><div className="container payments-container">
      <div className="payments-heading" data-reveal><Eyebrow>Official account details</Eyebrow><h2>Pay directly to<br /><em>Ecclesia Cooperative.</em></h2></div>
      <dl className="payment-account-card" data-reveal>
        <div className="payment-detail payment-account-name"><dt>Account name</dt><dd>Ecclesia Christian Agricultural multipurpose cooperative society</dd></div>
        <div className="payment-detail payment-account-number"><dt>Account Number</dt><dd>0016140476</dd></div>
        <div className="payment-detail"><dt>Bank Name</dt><dd>Bank of Agriculture (BOA)</dd></div>
      </dl>
      <aside className="payment-warning" role="note" data-reveal><span aria-hidden="true">!</span><p>All payments should go to our bank account. Any funds not received into our bank account will not be considered as paid.</p></aside>
    </div></section>
  </>;
}
