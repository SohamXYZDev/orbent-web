import React from "react";
import { Link } from "react-router-dom";
import "./draftSections.css";

interface CtaSectionProps {
  onJoinWaitlist?: () => void;
}

export function CtaSection({ onJoinWaitlist }: CtaSectionProps) {
  function handleClick() {
    if (onJoinWaitlist) {
      onJoinWaitlist();
      return;
    }
    const emailInput = document.getElementById("waitlist-email");
    if (emailInput) {
      emailInput.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => emailInput.focus(), 350);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <section className="orbent-cta-section" aria-label="Waitlist invitation">
      <div className="orbent-grid-left" aria-hidden="true" />
      <div className="orbent-grid-right">
        <p
          data-reveal=""
          style={{
            fontSize: "20px",
            fontWeight: 400,
            lineHeight: 1.5,
            color: "var(--ink, #181715)",
            maxWidth: "34ch",
            margin: "0 0 24px 0",
          }}
        >
          Reserve one of three founding agency seats before the cohort closes.
        </p>

        <div
          data-reveal=""
          style={{ display: "flex", alignItems: "baseline", gap: "20px" }}
        >
          <button
            type="button"
            className="orbent-draft-btn"
            onClick={handleClick}
            style={{
              height: "40px",
              padding: "0 18px",
              backgroundColor: "var(--accent, #bfb21a)",
              color: "var(--accent-ink, #181715)",
              border: "none",
              borderRadius: "4px",
              fontSize: "16px",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Join founding waitlist
          </button>

          <a
            href="#how-it-works"
            className="orbent-draft-link"
            style={{
              fontSize: "16px",
              color: "var(--ink, #181715)",
              textDecoration: "none",
            }}
          >
            Review the workflow &uarr;
          </a>
        </div>
      </div>
    </section>
  );
}

export function FooterStrip() {
  return (
    <footer className="orbent-footer-strip">
      <div style={{ color: "var(--muted, #63625c)" }}>
        Orbent &mdash; Social Buyer Intelligence
      </div>

      <nav className="orbent-footer-links" aria-label="Page sections">
        <a
          href="#how-it-works"
          className="orbent-draft-link"
          style={{ color: "var(--ink, #181715)", textDecoration: "none" }}
        >
          How it works
        </a>
        <a
          href="#showcase"
          className="orbent-draft-link"
          style={{ color: "var(--ink, #181715)", textDecoration: "none" }}
        >
          Showcase
        </a>
        <a
          href="#pricing"
          className="orbent-draft-link"
          style={{ color: "var(--ink, #181715)", textDecoration: "none" }}
        >
          Pricing
        </a>
        <a
          href="#faq"
          className="orbent-draft-link"
          style={{ color: "var(--ink, #181715)", textDecoration: "none" }}
        >
          FAQ
        </a>
      </nav>

      <div className="orbent-footer-right">
        <span style={{ color: "var(--muted, #63625c)" }}>2026 &middot; </span>
        <Link
          to="/privacy"
          className="orbent-draft-link"
          style={{ color: "var(--ink, #181715)", textDecoration: "none" }}
        >
          Privacy
        </Link>
        <span style={{ color: "var(--muted, #63625c)" }}> &middot; </span>
        <Link
          to="/terms"
          className="orbent-draft-link"
          style={{ color: "var(--ink, #181715)", textDecoration: "none" }}
        >
          Terms
        </Link>
      </div>
    </footer>
  );
}
