"use client";

import { useState } from "react";
import { coachMulti, coachSingle } from "@/lib/coach";
import { US_STATES } from "@/lib/questionnaire";

export default function CoachApplication() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data: Record<string, string> = {};
    for (const [k, v] of fd.entries()) {
      if (typeof v !== "string") continue;
      data[k] = data[k] ? `${data[k]}; ${v}` : v;
    }
    for (const q of coachMulti) {
      if (!data[q.key]) {
        setStatus("error");
        setError(`Please answer: ${q.label}`);
        return;
      }
    }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, list: "coach-application", placement: "coach-apply", page: window.location.pathname }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Something went wrong. Please try again.");
      setStatus("done");
      document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "done") {
    return (
      <div className="form-done" role="status" style={{ maxWidth: 720, marginTop: 28 }}>
        <strong>Thank you. Your application is in.</strong> We read every one personally and will reach out soon to set
        up a conversation.
      </div>
    );
  }

  let n = 0;
  const num = () => <span className="red">{String(++n).padStart(2, "0")}</span>;

  return (
    <form className="quiz" onSubmit={onSubmit}>
      <fieldset>
        <legend>{num()} Contact info</legend>
        <div className="quiz-row">
          <label>
            First name
            <input name="name" required autoComplete="given-name" />
          </label>
          <label>
            Last name
            <input name="lastName" required autoComplete="family-name" />
          </label>
        </div>
        <div className="quiz-row">
          <label>
            Email
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label>
            Phone
            <input name="phone" type="tel" required autoComplete="tel" />
          </label>
        </div>
        <div className="quiz-row">
          <label>
            City
            <input name="city" required autoComplete="address-level2" />
          </label>
          <label>
            State
            <select name="state" required defaultValue="">
              <option value="" disabled>
                Choose your state
              </option>
              {US_STATES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend>{num()} Social media (optional)</legend>
        <div className="quiz-row">
          <label>
            Instagram
            <input name="instagram" placeholder="@yourhandle" />
          </label>
          <label>
            Facebook
            <input name="facebook" placeholder="Name or profile link" />
          </label>
        </div>
        <label>
          TikTok, YouTube or website
          <input name="otherSocial" placeholder="Any other links" />
        </label>
      </fieldset>

      {coachMulti.map((q) => (
        <fieldset key={q.key}>
          <legend>
            {num()} {q.label} <span className="muted small">(pick all that apply)</span>
          </legend>
          <div className="choices">
            {q.options.map((o) => (
              <label key={o} className="choice">
                <input type="checkbox" name={q.key} value={o} />
                <span>{o}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      <fieldset>
        <legend>{num()} Specialties, certifications and education</legend>
        <label>
          Your specialties
          <input name="specialties" required placeholder="For example: fat loss, seniors, athletes, post-rehab, HIIT" />
        </label>
        <label>
          Certifications
          <textarea name="certifications" rows={3} maxLength={1000} required placeholder="For example: NASM-CPT, ACE, NSCA-CSCS, AFAA group fitness, CPR/AED (and the year)" />
        </label>
        <label>
          Education
          <textarea name="education" rows={2} maxLength={1000} placeholder="Degrees, courses or ongoing study (optional)" />
        </label>
      </fieldset>

      {coachSingle.map((q) => (
        <fieldset key={q.key}>
          <legend>
            {num()} {q.label}
          </legend>
          <div className="choices">
            {q.options.map((o, j) => (
              <label key={o} className="choice">
                <input type="radio" name={q.key} value={o} required={j === 0} />
                <span>{o}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      <fieldset>
        <legend>{num()} Your current business and clients</legend>
        <label>
          Where do you coach now, and roughly how many clients or classes do you have?
          <textarea name="business" rows={3} maxLength={1500} required placeholder="For example: independent trainer at a local gym, about 12 regular clients and 2 boot camps a week. Or: just getting started." />
        </label>
      </fieldset>

      <fieldset>
        <legend>{num()} Why do you coach?</legend>
        <label>
          Tell us your coaching philosophy and what drives you to help people
          <textarea name="philosophy" rows={5} maxLength={2500} required />
        </label>
      </fieldset>

      <fieldset>
        <legend>{num()} Anything else? (optional)</legend>
        <label>
          Anything else you&apos;d like us to know
          <textarea name="comments" rows={3} maxLength={1500} />
        </label>
      </fieldset>

      <input name="company" type="text" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <button type="submit" className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Submit my application"}
      </button>
      {status === "error" && <p className="form-error">{error}</p>}
    </form>
  );
}
