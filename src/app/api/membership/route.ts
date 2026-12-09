import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_PHOTO_SIZE = 1_500_000;
const MAX_PROOF_SIZE = 5_000_000;
const MAX_REQUEST_SIZE = 7_000_000;
const interests = new Set([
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
]);

function readText(form: FormData, key: string, maxLength: number, required = false) {
  const value = form.get(key);
  if (typeof value !== "string") return required ? null : "";
  const trimmed = value.trim();
  return trimmed.length <= maxLength && (!required || trimmed.length > 0) ? trimmed : null;
}

function photoExtension(bytes: Buffer): "jpg" | "png" | "webp" | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpg";
  if (bytes.length >= 8 && bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return "png";
  if (bytes.length >= 12 && bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") return "webp";
  return null;
}

function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export async function POST(request: Request) {
  const requestSize = Number(request.headers.get("content-length") || 0);
  if (requestSize > MAX_REQUEST_SIZE) {
    return NextResponse.json({ message: "The submission is too large. Please choose a photo under 1.5 MB." }, { status: 413 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ message: "Please submit the training application form again." }, { status: 400 });
  }

  // Quietly discard bot submissions caught by the honeypot.
  if (readText(form, "website", 200)) return NextResponse.json({ message: "Your application has been received." });

  const surname = readText(form, "surname", 80, true);
  const firstName = readText(form, "first_name", 80, true);
  const middleName = readText(form, "middle_name", 80);
  const fullName = [firstName, middleName, surname].filter(Boolean).join(" ").replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ");
  const gender = readText(form, "gender", 10, true);
  const age = readText(form, "age", 3, true);
  const dateOfBirth = readText(form, "date_of_birth", 10, true);
  const maritalStatus = readText(form, "marital_status", 20, true);
  const email = readText(form, "email", 190, true);
  const occupation = readText(form, "occupation", 120, true);
  const academicQualification = readText(form, "academic_qualification", 160, true);
  const phoneNumbers = readText(form, "phone_numbers", 100, true);
  const contactAddress = readText(form, "contact_address", 500, true);
  const nationality = readText(form, "nationality", 100, true);
  const stateOfOrigin = readText(form, "state_of_origin", 100, true);
  const religion = readText(form, "religion", 100, true);
  const spokenLanguages = readText(form, "spoken_languages", 200, true);
  const writtenLanguages = readText(form, "written_languages", 200, true);
  const hobbies = readText(form, "hobbies", 300);
  const healthStatus = readText(form, "health_status", 500);
  const agriculturalInterests = form.getAll("agricultural_interests").filter((value): value is string => typeof value === "string");
  const resideOnFarm = readText(form, "reside_on_farm", 3, true);
  const residenceDuration = readText(form, "residence_duration", 20);
  const referee1Name = readText(form, "referee1_name", 160, true);
  const referee1Phone = readText(form, "referee1_phone", 100, true);
  const referee1Address = readText(form, "referee1_address", 500, true);
  const referee1Workplace = readText(form, "referee1_workplace", 160, true);
  const referee1Designation = readText(form, "referee1_designation", 120, true);
  const referee2Name = readText(form, "referee2_name", 160, true);
  const referee2Phone = readText(form, "referee2_phone", 100, true);
  const referee2Address = readText(form, "referee2_address", 500, true);
  const referee2Workplace = readText(form, "referee2_workplace", 160, true);
  const referee2Designation = readText(form, "referee2_designation", 120, true);
  const signatureName = readText(form, "signature_name", 180, true);
  const signedDate = readText(form, "signed_date", 10, true);
  const consent = form.get("consent") === "on";
  const certifyAccuracy = form.get("certify_accuracy") === "on";
  const agreeRules = form.get("agree_rules") === "on";
  const photo = form.get("photo");
  const paymentProof = form.get("payment_proof");

  const allowedGender = new Set(["Male", "Female"]);
  const allowedMaritalStatus = new Set(["Single", "Married", "Other"]);
  const allowedResidenceDurations = new Set(["3 months", "6 months", "9 months", "12 months"]);
  const validPhoneNumbers = (value: string) => /^[+\d\s().,\/-]{7,100}$/.test(value) && (value.match(/\d/g) || []).length >= 7;
  if (!surname || !firstName || !fullName || !allowedGender.has(gender || "") || !age || !/^\d{1,3}$/.test(age) || Number(age) < 1 || Number(age) > 120 || !dateOfBirth || !validDate(dateOfBirth) || !allowedMaritalStatus.has(maritalStatus || "") || !occupation || !academicQualification || !phoneNumbers || !validPhoneNumbers(phoneNumbers) || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !contactAddress || !nationality || !stateOfOrigin || !religion || !spokenLanguages || !writtenLanguages || hobbies === null || healthStatus === null || agriculturalInterests.length === 0 || agriculturalInterests.some((interest) => !interests.has(interest)) || !resideOnFarm || !["Yes", "No"].includes(resideOnFarm) || (resideOnFarm === "Yes" && (!residenceDuration || !allowedResidenceDurations.has(residenceDuration))) || (resideOnFarm === "No" && residenceDuration) || !referee1Name || !validPhoneNumbers(referee1Phone || "") || !referee1Address || !referee1Workplace || !referee1Designation || !referee2Name || !validPhoneNumbers(referee2Phone || "") || !referee2Address || !referee2Workplace || !referee2Designation || !signatureName || !signedDate || !validDate(signedDate) || !consent || !certifyAccuracy || !agreeRules) {
    return NextResponse.json({ message: "Please check the required fields and try again." }, { status: 400 });
  }
  if (!(photo instanceof File) || photo.size === 0) {
    return NextResponse.json({ message: "Please add a profile photo to your application." }, { status: 400 });
  }
  if (photo.size > MAX_PHOTO_SIZE) {
    return NextResponse.json({ message: "Your photo must be 1.5 MB or smaller." }, { status: 413 });
  }
  if (!(paymentProof instanceof File) || paymentProof.size === 0) {
    return NextResponse.json({ message: "Please attach your proof of payment." }, { status: 400 });
  }
  if (paymentProof.size > MAX_PROOF_SIZE) {
    return NextResponse.json({ message: "Your proof of payment must be 5 MB or smaller." }, { status: 413 });
  }

  const bytes = Buffer.from(await photo.arrayBuffer());
  const extension = photoExtension(bytes);
  if (!extension) {
    return NextResponse.json({ message: "Use a valid JPEG, PNG or WebP image." }, { status: 400 });
  }
  const proofBytes = Buffer.from(await paymentProof.arrayBuffer());
  const proofImageExtension = photoExtension(proofBytes);
  const proofType = proofBytes.subarray(0, 5).toString("ascii") === "%PDF-"
    ? { extension: "pdf", contentType: "application/pdf" }
    : proofImageExtension
      ? { extension: proofImageExtension, contentType: proofImageExtension === "jpg" ? "image/jpeg" : `image/${proofImageExtension}` }
      : null;
  if (!proofType) {
    return NextResponse.json({ message: "Use a valid PDF, JPEG, PNG or WebP proof of payment." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  const recipient = process.env.APPLICATION_EMAIL_TO || "ecclesiacooperative01@gmail.com";
  if (!apiKey || !from) {
    return NextResponse.json({ message: "Online applications are temporarily unavailable. Please contact Ecclesia by phone or email." }, { status: 503 });
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: recipient,
      replyTo: `${fullName} <${email}>`,
      subject: `Training application · ${fullName}`,
      text: [
        "New Ecclesia Cooperative training application",
        "",
        `Surname: ${surname}`,
        `First name: ${firstName}`,
        `Middle name: ${middleName || "Not provided"}`,
        `Gender: ${gender}`,
        `Age: ${age}`,
        `Date of birth: ${dateOfBirth}`,
        `Marital status: ${maritalStatus}`,
        `Phone number(s): ${phoneNumbers}`,
        `Email: ${email}`,
        `Occupation: ${occupation}`,
        `Academic qualification: ${academicQualification}`,
        `Contact address: ${contactAddress}`,
        `Nationality: ${nationality}`,
        `State of origin: ${stateOfOrigin}`,
        `Religion: ${religion}`,
        `Spoken languages: ${spokenLanguages}`,
        `Written languages: ${writtenLanguages}`,
        `Hobbies: ${hobbies || "Not provided"}`,
        `Health status / physical challenges: ${healthStatus || "Not provided"}`,
        `Agricultural interests: ${agriculturalInterests.join(", ")}`,
        `Can reside on farm: ${resideOnFarm}`,
        `Residence duration: ${residenceDuration || "Not applicable"}`,
        "",
        `Referee 1: ${referee1Name}`,
        `Referee 1 address: ${referee1Address}`,
        `Referee 1 place of work: ${referee1Workplace}`,
        `Referee 1 designation: ${referee1Designation}`,
        `Referee 1 contact numbers: ${referee1Phone}`,
        `Referee 2: ${referee2Name}`,
        `Referee 2 address: ${referee2Address}`,
        `Referee 2 place of work: ${referee2Workplace}`,
        `Referee 2 designation: ${referee2Designation}`,
        `Referee 2 contact numbers: ${referee2Phone}`,
        "",
        `Applicant signature: ${signatureName}`,
        `Date signed: ${signedDate}`,
        "Consent to contact: Yes",
        "",
        "The applicant's passport photograph and proof of payment are attached.",
      ].join("\n"),
      attachments: [
        { filename: `membership-passport-photo.${extension}`, content: bytes, contentType: extension === "jpg" ? "image/jpeg" : `image/${extension}` },
        { filename: `proof-of-payment.${proofType.extension}`, content: proofBytes, contentType: proofType.contentType },
      ],
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ message: "Thank you. Your training application has been emailed to the Ecclesia team." }, { status: 201 });
  } catch {
    return NextResponse.json({ message: "We couldn’t send your application right now. Please try again or contact Ecclesia by phone or email." }, { status: 503 });
  }
}
