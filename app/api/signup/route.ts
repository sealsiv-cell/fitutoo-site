import { NextResponse } from "next/server";
import { cohortQuestions, US_STATES } from "@/lib/questionnaire";
import { coachMulti, coachSingle } from "@/lib/coach";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clip = (v: unknown, n = 500) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot field filled in: pretend success, store nothing.
  if (clip(body.company)) return NextResponse.json({ ok: true });

  const email = clip(body.email, 200).toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const row: Record<string, string> = {
    timestamp: new Date().toISOString(),
    email,
    name: clip(body.name, 100),
    phone: clip(body.phone, 40),
    goals: clip(body.goals, 1000),
    list: clip(body.list, 50),
    placement: clip(body.placement, 20),
    page: clip(body.page, 100),
  };

  if (row.list === "apex-questionnaire") {
    row.lastName = clip(body.lastName, 100);
    row.city = clip(body.city, 100);
    row.state = clip(body.state, 50);
    row.comments = clip(body.comments, 1500);
    if (!row.name || !row.lastName || !row.city || !US_STATES.includes(row.state)) {
      return NextResponse.json({ error: "Please fill in your name, city and state." }, { status: 400 });
    }
    for (const q of cohortQuestions) {
      const answer = clip(body[q.key], 200);
      if (!q.options.includes(answer)) {
        return NextResponse.json({ error: `Please answer: ${q.label}` }, { status: 400 });
      }
      row[q.key] = answer;
    }
  }

  if (row.list === "coach-application") {
    row.lastName = clip(body.lastName, 100);
    row.city = clip(body.city, 100);
    row.state = clip(body.state, 50);
    row.instagram = clip(body.instagram, 200);
    row.facebook = clip(body.facebook, 200);
    row.otherSocial = clip(body.otherSocial, 300);
    row.specialties = clip(body.specialties, 500);
    row.certifications = clip(body.certifications, 1000);
    row.education = clip(body.education, 1000);
    row.business = clip(body.business, 1500);
    row.philosophy = clip(body.philosophy, 2500);
    row.comments = clip(body.comments, 1500);
    if (!row.name || !row.lastName || !row.phone || !row.city || !US_STATES.includes(row.state)) {
      return NextResponse.json({ error: "Please fill in your name, phone, city and state." }, { status: 400 });
    }
    if (!row.specialties || !row.certifications || !row.business || !row.philosophy) {
      return NextResponse.json({ error: "Please fill in every required question." }, { status: 400 });
    }
    for (const q of coachMulti) {
      const picked = clip(body[q.key], 1000).split("; ").filter((o) => q.options.includes(o));
      if (picked.length === 0) return NextResponse.json({ error: `Please answer: ${q.label}` }, { status: 400 });
      row[q.key] = picked.join(", ");
    }
    for (const q of coachSingle) {
      const answer = clip(body[q.key], 200);
      if (!q.options.includes(answer)) {
        return NextResponse.json({ error: `Please answer: ${q.label}` }, { status: 400 });
      }
      row[q.key] = answer;
    }
  }

  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!url) {
    console.warn("GOOGLE_SHEET_WEBHOOK_URL is not set; signup not saved:", row);
    return NextResponse.json({ error: "Signups are not connected yet. Please try again soon." }, { status: 503 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...row, secret: process.env.GOOGLE_SHEET_SECRET || "" }),
      redirect: "follow",
    });
    const text = await res.text();
    if (!res.ok || !text.includes('"ok":true')) throw new Error(`Sheet responded ${res.status}: ${text.slice(0, 200)}`);
  } catch (err) {
    console.error("Failed to save signup", err);
    return NextResponse.json({ error: "We couldn't save that just now. Please try again." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
