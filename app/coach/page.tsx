import type { Metadata } from "next";
import Image from "next/image";
import CoachApplication from "@/components/CoachApplication";
import { coachPay as pay, foundingCoach as fc } from "@/lib/coach";

export const metadata: Metadata = {
  title: "Coach with FitU: Trainer & Instructor Application",
  description:
    "FitU is hiring weight trainers, conditioning trainers and class instructors. Flexible part-time or full-time coaching, paid through the FitU Apex app. Apply in a few minutes.",
};

const roles = [
  { icon: "🏋️", title: "Weight trainers", text: "Strength and muscle-building coaches who teach good form and smart progression." },
  { icon: "🔥", title: "Conditioning trainers", text: "Coaches who build engines: stamina, mobility, speed and work capacity." },
  { icon: "👥", title: "Class instructors", text: "Boot camp, step, circuit and other group classes that people look forward to." },
];

const perks = [
  { title: "Your schedule", text: "Part-time or full-time. Coach the hours that fit your life." },
  { title: "Your business, your call", text: "Bring your current clients into FitU, or keep your own business completely separate." },
  { title: "In person or virtual", text: "Train people where you are, online, or both." },
  { title: "Free Pro+ for you", text: "Every FitU coach gets the Pro+ plan of the Apex app at no cost." },
];

export default function Coach() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <Image src="/images/gym-row.jpg" alt="" fill priority className="hero-bg" sizes="100vw" />
        <div className="wrap">
          <div className="hero-copy">
            <span className="eyebrow">Now hiring · Trainers &amp; instructors</span>
            <h1 style={{ fontSize: "clamp(2.1rem, 5vw, 3.8rem)" }}>
              Coach with <span className="red">FitU</span>
            </h1>
            <p className="lead">
              We&apos;re looking for coaches who truly care about health, wellness and the well-being of others. If you
              love teaching and want to spread real knowledge, not just physiques or shortcuts, we want to hear from you.
            </p>
            <div className="btn-row">
              <a href="#apply" className="btn">Apply to coach</a>
              <a href="#pay" className="btn ghost">See the pay</a>
            </div>
          </div>
        </div>
      </section>

      {/* Who we want */}
      <section>
        <div className="wrap">
          <div className="center">
            <span className="eyebrow">Who we&apos;re looking for</span>
            <h2>Three ways to coach with us</h2>
          </div>
          <div className="grid g3" style={{ marginTop: 36 }}>
            {roles.map((r) => (
              <div key={r.title} className="card">
                <div className="icon" aria-hidden="true">{r.icon}</div>
                <h3>{r.title}</h3>
                <p className="muted">{r.text}</p>
              </div>
            ))}
          </div>
          <div className="split" style={{ marginTop: 56 }}>
            <div>
              <h2>
                Passion and knowledge <span className="red">first</span>
              </h2>
              <p className="lead">
                FitU is a Benefit Corporation built to create health and wellness opportunities for anyone who wants a
                better life. Our coaches are educated, keep learning, and want the people they train to understand the
                why behind the work.
              </p>
              <ul className="checks">
                <li>You care about the whole person: health, energy and confidence</li>
                <li>You have the education or certifications to back up your coaching</li>
                <li>You enjoy teaching and sharing what you know</li>
                <li>You believe in lasting habits over quick fixes</li>
              </ul>
            </div>
            <Image src="/images/couple.jpg" alt="FitU coaches" width={800} height={1000} style={{ maxHeight: 520, objectFit: "cover" }} />
          </div>
        </div>
      </section>

      {/* Flexibility */}
      <section className="alt">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow">Built around you</span>
            <h2>Flexible by design</h2>
          </div>
          <div className="grid g2" style={{ marginTop: 36 }}>
            {perks.map((p) => (
              <div key={p.title} className="card">
                <h3>{p.title}</h3>
                <p className="muted">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pay */}
      <section id="pay">
        <div className="wrap">
          <div className="center">
            <span className="eyebrow">How you get paid</span>
            <h2>Paid through the FitU Apex app</h2>
            <p className="lead" style={{ maxWidth: 680, margin: "0 auto" }}>
              Sessions, classes and referrals are tracked in the app, so you can focus on coaching.
            </p>
          </div>
          <div className="grid g3" style={{ marginTop: 36 }}>
            <div className="card">
              <div className="plan-price">{pay.sessionRate}</div>
              <h3>Per 1-on-1 session</h3>
              <p className="muted">Grow to {pay.topRate} per session as you build your track record.</p>
            </div>
            <div className="card">
              <div className="plan-price">{pay.sessionRate}</div>
              <h3>Per class</h3>
              <p className="muted">
                For classes of up to {pay.classMax} people, rising to {pay.topRate} as your classes fill up.
              </p>
            </div>
            <div className="card">
              <div className="plan-price">
                {pay.referral}<span> / month</span>
              </div>
              <h3>Per referred member</h3>
              <p className="muted">For every paying member you refer, every month they stay.</p>
            </div>
          </div>
          <p className="center muted" style={{ marginTop: 24 }}>
            Plus a free Pro+ plan. Pay is negotiable for experienced coaches. Let&apos;s talk.
          </p>
        </div>
      </section>

      {/* Founding Coach */}
      <section className="urgent">
        <div className="wrap split">
          <div>
            <span className="eyebrow" style={{ fontSize: "1rem" }}>
              Founding Coach · first {fc.spots} coaches by {fc.deadline}
            </span>
            <h2>
              Get in early and <span className="red">lock in more</span>
            </h2>
            <p className="lead">
              The first {fc.spots} coaches who join by {fc.deadline} become FitU Founding Coaches.
            </p>
          </div>
          <ul className="checks">
            <li>{fc.referral} a month (instead of {pay.referral}) for each referred paying member, for your first year</li>
            <li>A {fc.bonus} bonus after 90 days and 40 sessions or classes</li>
            <li>Automatic move to the {pay.topRate} rate after 25 well-rated sessions</li>
            <li>Founding Coach badge, featured placement and earlier access to scheduling</li>
            <li>Rate lock: your pay never drops below your founding terms</li>
          </ul>
        </div>
      </section>

      {/* Application */}
      <section id="apply">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <span className="eyebrow">Application</span>
          <h2>
            Apply to <span className="red">coach with FitU</span>
          </h2>
          <p className="lead">
            It takes about five minutes. We read every application and will reach out to set up a conversation.
          </p>
          <CoachApplication />
        </div>
      </section>
    </>
  );
}
