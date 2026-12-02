"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowRight, Check, Upload } from "@/components/icons";

const maxPhotoBytes = 1_500_000;
const maxProofBytes = 5_000_000;
const interestOptions = [
  "Crop production and processing",
  "Poultry",
  "Mammals (cattle, sheep, goats, pigs)",
  "Micro-livestock / companion animals",
  "Fish farming",
  "Agro-food processing (yoghurt, cheese, BBQ, suya, dry fish, ice cream)",
  "Agribusiness / marketing",
  "Snacks / pastries, small chops, drinks, jams",
  "Agricultural equipment maintenance",
  "All of the above",
];

export function MembershipForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [photoName, setPhotoName] = useState("");
  const [proofName, setProofName] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [proofError, setProofError] = useState("");
  const [resideOnFarm, setResideOnFarm] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  function updatePhoto(event: ChangeEvent<HTMLInputElement>) {
    const photo = event.target.files?.[0];
    setPhotoError("");
    if (!photo) {
      setPhotoName("");
      return;
    }
    if (photo.size > maxPhotoBytes) {
      event.target.value = "";
      setPhotoName("");
      setPhotoError("Choose a passport photograph no larger than 1.5 MB.");
      return;
    }
    setPhotoName(`${photo.name} · ${(photo.size / 1_000_000).toFixed(2)} MB`);
  }

  function updateProof(event: ChangeEvent<HTMLInputElement>) {
    const proof = event.target.files?.[0];
    setProofError("");
    if (!proof) {
      setProofName("");
      return;
    }
    if (proof.size > maxProofBytes || !["application/pdf", "image/jpeg", "image/png", "image/webp"].includes(proof.type)) {
      event.target.value = "";
      setProofName("");
      setProofError("Choose a PDF, JPEG, PNG or WebP proof of payment no larger than 5 MB.");
      return;
    }
    setProofName(`${proof.name} · ${(proof.size / 1_000_000).toFixed(2)} MB`);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setSuccess(false);
    setSubmitting(true);
    try {
      const response = await fetch("/api/membership", { method: "POST", body: new FormData(event.currentTarget) });
      const result = await response.json() as { message?: string };
      setMessage(result.message || "We couldn’t process the application. Please try again.");
      if (response.ok) {
        setSuccess(true);
        setPhotoName("");
        setProofName("");
        setResideOnFarm("");
        formRef.current?.reset();
      }
    } catch {
      setMessage("We couldn’t connect to Ecclesia. Please try again or use the contact details below.");
    } finally {
      setSubmitting(false);
    }
  }

  return <form className="application-form" ref={formRef} onSubmit={submit}>
    {message && <div className={`form-message${success ? " form-message-success" : ""}`} role="status"><span>{success ? <Check size={17} /> : null}</span>{message}</div>}
    <div className="form-field-grid">
      <div className="form-section-label form-field-wide"><h3>Personal details</h3></div>
      <label className="form-field"><span>Surname <b>*</b></span><input name="surname" autoComplete="family-name" maxLength={80} required /></label>
      <label className="form-field"><span>First name <b>*</b></span><input name="first_name" autoComplete="given-name" maxLength={80} required /></label>
      <label className="form-field"><span>Middle name</span><input name="middle_name" autoComplete="additional-name" maxLength={80} /></label>
      <fieldset className="form-choice-group"><legend>Gender <b>*</b></legend><div className="form-choice-options"><label><input type="radio" name="gender" value="Male" required /> Male</label><label><input type="radio" name="gender" value="Female" /> Female</label></div></fieldset>
      <label className="form-field"><span>Age <b>*</b></span><input name="age" type="number" min={1} max={120} inputMode="numeric" required /></label>
      <label className="form-field"><span>Date of birth <small>(day / month / year)</small> <b>*</b></span><input name="date_of_birth" type="date" required /></label>
      <fieldset className="form-choice-group form-field-wide"><legend>Marital status <b>*</b></legend><div className="form-choice-options"><label><input type="radio" name="marital_status" value="Single" required /> Single</label><label><input type="radio" name="marital_status" value="Married" /> Married</label><label><input type="radio" name="marital_status" value="Other" /> Other</label></div></fieldset>
      <label className="form-field"><span>Occupation <b>*</b></span><input name="occupation" autoComplete="organization-title" maxLength={120} required /></label>
      <label className="form-field"><span>Academic qualification <b>*</b></span><input name="academic_qualification" maxLength={160} required /></label>
      <label className="form-field"><span>Phone number(s) <b>*</b></span><input name="phone_numbers" type="text" inputMode="tel" maxLength={100} placeholder="Include country code; separate numbers with a comma" required /></label>
      <label className="form-field"><span>Email address <b>*</b></span><input name="email" type="email" autoComplete="email" maxLength={190} required /></label>
      <label className="form-field form-field-wide"><span>Contact address <b>*</b></span><textarea name="contact_address" maxLength={500} rows={2} required /></label>
      <label className="form-field"><span>Nationality <b>*</b></span><input name="nationality" maxLength={100} required /></label>
      <label className="form-field"><span>State of origin <b>*</b></span><input name="state_of_origin" maxLength={100} required /></label>
      <label className="form-field"><span>Religion <b>*</b></span><input name="religion" maxLength={100} required /></label>
      <label className="form-field"><span>Spoken languages <b>*</b></span><input name="spoken_languages" maxLength={200} required /></label>
      <label className="form-field"><span>Written languages <b>*</b></span><input name="written_languages" maxLength={200} required /></label>
      <label className="form-field"><span>Hobbies <small>(optional)</small></span><input name="hobbies" maxLength={300} /></label>
      <label className="form-field form-field-wide"><span>Health status / physical challenges <small>(optional)</small></span><textarea name="health_status" maxLength={500} rows={2} /></label>

      <fieldset className="form-choice-group form-field-wide"><legend>Areas of agriculture you are interested in <b>*</b><small> Select all that apply.</small></legend><div className="form-checkbox-grid">{interestOptions.map((interest) => <label key={interest}><input type="checkbox" name="agricultural_interests" value={interest} />{interest}</label>)}</div></fieldset>
      <fieldset className="form-choice-group form-field-wide"><legend>Can you reside on the farm for the duration of your training? <b>*</b></legend><div className="form-choice-options"><label><input type="radio" name="reside_on_farm" value="Yes" required checked={resideOnFarm === "Yes"} onChange={() => setResideOnFarm("Yes")} /> Yes</label><label><input type="radio" name="reside_on_farm" value="No" required checked={resideOnFarm === "No"} onChange={() => setResideOnFarm("No")} /> No</label></div></fieldset>
      {resideOnFarm === "Yes" && <label className="form-field"><span>If yes, for how long? <b>*</b></span><select name="residence_duration" defaultValue="" required><option value="" disabled>Choose duration</option><option value="3 months">3 months</option><option value="6 months">6 months</option><option value="9 months">9 months</option><option value="12 months">12 months</option></select></label>}

      <div className="form-section-label form-field-wide"><h3>Referees</h3><p>Please provide details for both referees, as requested on the application form.</p></div>
      {([1, 2] as const).map((number) => <div className="referee-fields form-field-wide" key={number}>
        <h4>Referee {number}</h4>
        <div className="form-field-grid">
          <label className="form-field"><span>Name <b>*</b></span><input name={`referee${number}_name`} maxLength={160} required /></label>
          <label className="form-field"><span>Contact numbers <b>*</b></span><input name={`referee${number}_phone`} type="text" inputMode="tel" maxLength={100} required /></label>
          <label className="form-field form-field-wide"><span>Address <b>*</b></span><textarea name={`referee${number}_address`} maxLength={500} rows={2} required /></label>
          <label className="form-field"><span>Place of work <b>*</b></span><input name={`referee${number}_workplace`} maxLength={160} required /></label>
          <label className="form-field"><span>Designation <b>*</b></span><input name={`referee${number}_designation`} maxLength={120} required /></label>
        </div>
      </div>)}

      <div className="form-section-label form-field-wide"><h3>Attachments and declaration</h3></div>
      <div className="form-field form-field-wide"><span className="upload-label">Passport photograph <b>*</b></span><label className={`upload-box${photoName ? " upload-box-selected" : ""}`} htmlFor="photo"><span className="upload-icon"><Upload size={18} /></span><span><strong>{photoName || "Choose a passport photograph"}</strong><small>JPEG, PNG or WebP · 1.5 MB maximum</small></span><input id="photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" required onChange={updatePhoto} aria-describedby="photo-help" /></label><span className={`field-help${photoError ? " field-error" : ""}`} id="photo-help" role={photoError ? "alert" : undefined}>{photoError || "Attach a recent passport-style photograph."}</span></div>
      <div className="form-field form-field-wide"><span className="upload-label">Proof of payment <b>*</b></span><label className={`upload-box${proofName ? " upload-box-selected" : ""}`} htmlFor="payment-proof"><span className="upload-icon"><Upload size={18} /></span><span><strong>{proofName || "Choose proof of payment"}</strong><small>PDF, JPEG, PNG or WebP · 5 MB maximum</small></span><input id="payment-proof" name="payment_proof" type="file" accept="application/pdf,image/jpeg,image/png,image/webp" required onChange={updateProof} aria-describedby="proof-help" /></label><span className={`field-help${proofError ? " field-error" : ""}`} id="proof-help" role={proofError ? "alert" : undefined}>{proofError || "The application form asks for proof of payment. Payment instructions are on the downloadable form."}</span></div>
      <label className="form-field"><span>Signature (type your full name) <b>*</b></span><input name="signature_name" autoComplete="name" maxLength={180} required /></label>
      <label className="form-field"><span>Date signed <b>*</b></span><input name="signed_date" type="date" required /></label>
    </div>
    <label className="application-consent"><input type="checkbox" name="certify_accuracy" required /><span>I certify that the information I have provided is accurate and true to the best of my knowledge. <b>*</b></span></label>
    <label className="application-consent"><input type="checkbox" name="agree_rules" required /><span>I agree to follow the rules and regulations of the management. <b>*</b></span></label>
    <label className="application-consent"><input type="checkbox" name="consent" required /><span>I agree that Ecclesia may review this application, including the information and documents I submit, and contact me about next steps. <b>*</b></span></label>
    <div className="honeypot-field" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <button className="button button-dark submit-application" type="submit" disabled={submitting}>{submitting ? "Sending application…" : "Submit membership application"}<ArrowRight size={17} /></button>
    <p className="form-footnote">Fields marked * are required. Your details, passport photograph and proof of payment are emailed directly to Ecclesia and are not published on the website.</p>
  </form>;
}
