import React from "react";
import "./draftSections.css";

interface FaqEntry {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqEntry[] = [
  {
    question: "Does Orbent post or DM from our accounts?",
    answer:
      "No. Orbent is strictly read-only across Reddit, X, and LinkedIn, so your accounts are never connected to automated posting or exposed to platform bans.",
  },
  {
    question: "How does it filter out job seekers and other agencies?",
    answer:
      "Our semantic gatekeeper scores commercial intent from 0 to 10 and drops anything below 7.5, removing W2 resumes, student requests, and agency self-promotion before you see it.",
  },
  {
    question: "How fast do qualified buyer threads arrive?",
    answer:
      "High-intent posts are scored within minutes of going live and delivered to your Slack channel or daily digest so you can reply while the conversation is still open.",
  },
  {
    question: "Why peer openers instead of cold pitch templates?",
    answer:
      "Founders on Reddit and X ignore obvious templates. Each opener references the exact problem the buyer described so your reply reads like a helpful peer.",
  },
  {
    question: "What is included in the Founding Agency Partner tier?",
    answer:
      "You get full done-for-you channel setup, custom intent rules for your niche, Slack delivery, and direct onboarding for $500/mo while the three founding seats remain.",
  },
  {
    question: "Can we sync qualified buyers into Smartlead?",
    answer:
      "Yes. The Enriched Email and Smartlead add-on resolves verified decision-maker emails where available and pushes them straight into your warm sequence.",
  },
  {
    question: "Which agencies see the best return?",
    answer:
      "B2B service shops selling $3,000+ retainers (paid acquisition, technical SEO, Webflow, productized design, and custom software) where one closed client pays for the year.",
  },
  {
    question: "When does Self-Serve Phase 2 open?",
    answer:
      "Curated Niche Packs launch after the founding agency cohort is settled. Joining the waitlist now reserves early access at $120/mo.",
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      className="orbent-grid-section"
      style={{ paddingTop: "56px", paddingBottom: "24px" }}
      aria-labelledby="faq-heading"
    >
      <div className="orbent-grid-left">
        <h2
          id="faq-heading"
          data-reveal=""
          style={{
            fontSize: "27px",
            fontWeight: 400,
            lineHeight: 1.2,
            letterSpacing: "-0.01em",
            color: "var(--ink, #181715)",
            margin: 0,
          }}
        >
          Common questions
        </h2>
      </div>

      <div className="orbent-grid-right">
        <div className="orbent-faq-columns">
          {FAQ_ITEMS.map((item) => (
            <p
              key={item.question}
              className="orbent-faq-item"
              data-reveal=""
            >
              <span style={{ fontWeight: 500 }}>{item.question}</span>{" "}
              <span style={{ fontWeight: 400 }}>{item.answer}</span>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
