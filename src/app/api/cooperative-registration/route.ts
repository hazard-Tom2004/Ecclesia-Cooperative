import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_PHOTO_SIZE = 1_500_000;
const MAX_REQUEST_SIZE = 2_000_000;

function readText(form: FormData, key: string, maxLength: number, required = false) {
  const value = form.get(key);
  if (typeof value !== "string") return required ? null : "";
  const trimmed = value.trim();
  return trimmed.length <= maxLength && (!required || trimmed.length > 0) ? trimmed : null;
}

function photoType(bytes: Buffer) {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return { extension: "jpg", contentType: "image/jpeg" };
  if (bytes.length >= 8 && bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return { extension: "png", contentType: "image/png" };
  if (bytes.length >= 12 && bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") return { extension: "webp", contentType: "image/webp" };
  return null;
}

function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export async function POST(request: Request) {
  const requestSize = Number(request.headers.get("content-length") || 0);
  if (requestSize > MAX_REQUEST_SIZE) return NextResponse.json({ message: "The submission is too large. Please choose a passport photo under 1.5 MB." }, { status: 413 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ message: "Please complete and submit the membership registration form again." }, { status: 400 });
  }

  if (readText(form, "website", 200)) return NextResponse.json({ message: "Your registration has been received." });

  const fullName = readText(form, "full_name", 180, true);
  const phone = readText(form, "phone_number", 60, true);
  const age = readText(form, "age", 3, true);
  const dateOfBirth = readText(form, "date_of_birth", 10, true);
  const education = readText(form, "education", 240, true);
  const jobExperience = readText(form, "job_experience", 1000);
  const hobbies = readText(form, "hobbies", 300);
  const contactEmailAddress = readText(form, "contact_email_address", 500, true);
  const nextOfKin = readText(form, "next_of_kin", 180, true);
  const nextOfKinContact = readText(form, "next_of_kin_contact", 60, true);
  const guarantorFullName = readText(form, "guarantor_full_name", 180, true);
  const homeAddress = readText(form, "home_address", 600, true);
  const homePhone = readText(form, "home_phone", 60, true);
  const homeEmail = readText(form, "home_email", 190, true);
  const occupation = readText(form, "occupation", 160, true);
  const photo = form.get("photo");

  const validEmail = (value: string | null) => !!value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  if (!fullName || !phone || !/^\d{1,3}$/.test(age || "") || Number(age) < 1 || Number(age) > 120 || !dateOfBirth || !validDate(dateOfBirth) || !education || jobExperience === null || hobbies === null || !contactEmailAddress || !nextOfKin || !nextOfKinContact || !guarantorFullName || !homeAddress || !homePhone || !validEmail(homeEmail) || !occupation || !(photo instanceof File) || !photo.size) {
    return NextResponse.json({ message: "Please check the required fields and try again." }, { status: 400 });
  }
  if (photo.size > MAX_PHOTO_SIZE) return NextResponse.json({ message: "Choose a passport photograph no larger than 1.5 MB." }, { status: 413 });

  const bytes = Buffer.from(await photo.arrayBuffer());
  const detectedType = photoType(bytes);
  if (!detectedType) return NextResponse.json({ message: "Use a valid JPEG, PNG or WebP passport photograph." }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  const recipient = process.env.APPLICATION_EMAIL_TO || "ecclesiacooperative01@gmail.com";
  if (!apiKey || !from) return NextResponse.json({ message: "Online registrations are temporarily unavailable. Please contact Ecclesia by phone or email." }, { status: 503 });

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: recipient,
      replyTo: homeEmail ?? undefined,
      subject: `Membership registration · ${fullName}`,
      text: [
        "New Ecclesia Cooperative membership registration",
        "",
        `Full name: ${fullName}`,
        `Phone number: ${phone}`,
        `Age: ${age}`,
        `Date of birth: ${dateOfBirth}`,
        `Formal / informal education: ${education}`,
        `Job experience: ${jobExperience || "Not provided"}`,
        `Hobbies: ${hobbies || "Not provided"}`,
        `Contact / email address: ${contactEmailAddress}`,
        `Next of kin: ${nextOfKin}`,
        `Next of kin contact: ${nextOfKinContact}`,
        `Guarantor full name: ${guarantorFullName}`,
        `Home address: ${homeAddress}`,
        `Phone number: ${homePhone}`,
        `Email address: ${homeEmail}`,
        `Occupation: ${occupation}`,
        "",
        "The member's passport photograph is attached.",
      ].join("\n"),
      attachments: [{ filename: `membership-passport-photo.${detectedType.extension}`, content: bytes, contentType: detectedType.contentType }],
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ message: "Thank you. Your membership registration has been sent to the Ecclesia team." }, { status: 201 });
  } catch {
    return NextResponse.json({ message: "We couldn’t send your registration right now. Please try again or contact Ecclesia by phone or email." }, { status: 503 });
  }
}
