"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowRight, Check, Upload } from "@/components/icons";

const maxPhotoBytes = 1_500_000;

export function CooperativeRegistrationForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [photoName, setPhotoName] = useState("");
  const [photoError, setPhotoError] = useState("");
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
    if (photo.size > maxPhotoBytes || !["image/jpeg", "image/png", "image/webp"].includes(photo.type)) {
      event.target.value = "";
      setPhotoName("");
      setPhotoError("Choose a JPEG, PNG or WebP passport photograph no larger than 1.5 MB.");
      return;
    }
    setPhotoName(`${photo.name} · ${(photo.size / 1_000_000).toFixed(2)} MB`);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setSuccess(false);
    setSubmitting(true);
    try {
      const response = await fetch("/api/cooperative-registration", { method: "POST", body: new FormData(event.currentTarget) });
      const result = await response.json() as { message?: string };
      setMessage(result.message || "We couldn’t process your registration. Please try again.");
      if (response.ok) {
        setSuccess(true);
        setPhotoName("");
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
      <div className="form-section-label form-field-wide"><h3>Personal information</h3></div>
      <label className="form-field form-field-wide"><span>Full name <small>(first name, middle name, surname)</small> <b>*</b></span><input name="full_name" autoComplete="name" maxLength={180} required /></label>
      <label className="form-field"><span>Phone number <b>*</b></span><input name="phone_number" type="tel" autoComplete="tel" inputMode="tel" maxLength={60} required /></label>
      <label className="form-field"><span>Age <b>*</b></span><input name="age" type="number" min={1} max={120} inputMode="numeric" required /></label>
      <label className="form-field"><span>Date of birth <b>*</b></span><input name="date_of_birth" type="date" required /></label>
      <label className="form-field"><span>Formal / informal education <b>*</b></span><input name="education" maxLength={240} required /></label>
      <label className="form-field"><span>Job experience <small>(optional)</small></span><textarea name="job_experience" maxLength={1000} rows={3} /></label>
      <label className="form-field"><span>Hobbies <small>(optional)</small></span><input name="hobbies" maxLength={300} /></label>
      <label className="form-field form-field-wide"><span>Contact / email address <b>*</b></span><textarea name="contact_email_address" maxLength={500} rows={2} required /></label>

      <div className="form-section-label form-field-wide"><h3>Emergency and guarantor details</h3></div>
      <label className="form-field"><span>Next of kin <b>*</b></span><input name="next_of_kin" maxLength={180} required /></label>
      <label className="form-field"><span>Next of kin contact <b>*</b></span><input name="next_of_kin_contact" type="tel" inputMode="tel" maxLength={60} required /></label>
      <label className="form-field form-field-wide"><span>Guarantor information: full name <b>*</b></span><input name="guarantor_full_name" maxLength={180} required /></label>

      <div className="form-section-label form-field-wide"><h3>Address and occupation</h3></div>
      <label className="form-field form-field-wide"><span>Home address <b>*</b></span><textarea name="home_address" maxLength={600} rows={3} required /></label>
      <label className="form-field"><span>Phone number <b>*</b></span><input name="home_phone" type="tel" inputMode="tel" maxLength={60} required /></label>
      <label className="form-field"><span>Email address <b>*</b></span><input name="home_email" type="email" autoComplete="email" maxLength={190} required /></label>
      <label className="form-field form-field-wide"><span>Occupation <b>*</b></span><input name="occupation" maxLength={160} required /></label>

      <div className="form-section-label form-field-wide"><h3>Passport photograph</h3><p>Please attach a recent passport-style photograph.</p></div>
      <div className="form-field form-field-wide"><span className="upload-label">Passport photograph <b>*</b></span><label className={`upload-box${photoName ? " upload-box-selected" : ""}`} htmlFor="membership-photo"><span className="upload-icon"><Upload size={18} /></span><span><strong>{photoName || "Choose your passport photograph"}</strong><small>JPEG, PNG or WebP · 1.5 MB maximum</small></span><input id="membership-photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" required onChange={updatePhoto} aria-describedby="membership-photo-help" /></label><span className={`field-help${photoError ? " field-error" : ""}`} id="membership-photo-help" role={photoError ? "alert" : undefined}>{photoError || "The photograph will be included with your registration."}</span></div>
    </div>
    <div className="honeypot-field" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <button className="button button-dark submit-application" type="submit" disabled={submitting}>{submitting ? "Sending registration…" : "Submit membership registration"}<ArrowRight size={17} /></button>
    <p className="form-footnote">Fields marked * are required. Your registration and passport photograph will be sent to the Ecclesia team.</p>
  </form>;
}
