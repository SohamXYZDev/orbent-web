import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/draft.css";
import {
  HeroDemoPanel,
  HowItWorksSection,
  ShowcaseSection,
  PricingSection,
  FaqSection,
  CtaSection,
  FooterStrip,
} from "../components/draft";

const WAITLIST_ENDPOINT = "https://www.sohamxyz.com/api/orbent-waitlist";

export default function Draft() {
  const rootRef = useRef<HTMLDivElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);

  const [email, setEmail] = useState("");
  const [waitlistCount, setWaitlistCount] = useState<number>(150);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [queueNumber, setQueueNumber] = useState<number>(151);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const prevBg = document.body.style.backgroundColor;
    const prevColor = document.body.style.color;
    document.body.style.backgroundColor = "#e8e8e3";
    document.body.style.color = "#181715";
    return () => {
      document.body.style.backgroundColor = prevBg;
      document.body.style.color = prevColor;
    };
  }, []);

  useEffect(() => {
    let active = true;
    fetch(WAITLIST_ENDPOINT)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        const n =
          typeof data.count === "number"
            ? data.count
            : typeof data.total === "number"
              ? data.total
              : 0;
        if (n > 0) {
          setWaitlistCount(150 + n);
        }
      })
      .catch(() => {
        // Keep 150 baseline when offline or unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (targets.length === 0) return;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.setAttribute("data-reveal", "visible"));
      return;
    }

    const vh = window.innerHeight || 800;
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.92) {
        el.setAttribute("data-reveal", "visible");
      } else {
        el.setAttribute("data-reveal", "hidden");
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
    );

    targets.forEach((el) => {
      if (el.getAttribute("data-reveal") === "hidden") {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  const handleJoinWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!trimmed || !trimmed.includes("@")) {
      setErrorMessage("Enter a valid work email.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const res = await fetch(WAITLIST_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          source: "orbent.tech",
        }),
      });

      if (!res.ok) {
        throw new Error(`Waitlist request failed (${res.status})`);
      }

      const data = await res.json().catch(() => null);
      const nextCount = waitlistCount + 1;
      setWaitlistCount(nextCount);
      setQueueNumber(
        typeof data?.position === "number" ? 150 + data.position : nextCount
      );
      setSubmitted(true);
    } catch {
      setErrorMessage("Could not reserve a spot right now. Try again shortly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToWaitlist = () => {
    const input = emailInputRef.current || document.getElementById("waitlist-email");
    if (input) {
      input.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => input.focus(), 320);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div ref={rootRef} className="orbent-draft">
      <header className="draft-hero">
        <div className="draft-hero-top draft-enter">
          <div className="draft-mark" aria-label="Orbent">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="10"
                cy="10"
                r="7.5"
                stroke="#181715"
                strokeWidth="1.35"
              />
              <circle cx="14.5" cy="5.5" r="2.2" fill="#bfb21a" />
            </svg>
            <span className="draft-mark-label">Orbent</span>
          </div>

          <Link to="/" className="draft-live-link">
            Live site &rarr;
          </Link>
        </div>

        <div className="draft-hero-grid">
          <div className="draft-hero-column">
            <h1 className="draft-hero-h1 draft-enter draft-delay-1">
              Three channels.
              <br />
              Active buyers only.
            </h1>

            <p className="draft-hero-lead draft-enter draft-delay-2">
              Orbent monitors Reddit, X, and LinkedIn read-only to surface active
              B2B agency buyers and write peer openers.
            </p>

            <form
              className="draft-waitlist-form draft-enter draft-delay-3"
              onSubmit={handleJoinWaitlist}
              noValidate
            >
              {submitted ? (
                <p className="draft-waitlist-status" role="status">
                  Reserved #{queueNumber} for {email.trim().toLowerCase()}.
                </p>
              ) : (
                <div className="draft-waitlist-row">
                  <label htmlFor="waitlist-email" className="sr-only">
                    Work email
                  </label>
                  <input
                    ref={emailInputRef}
                    id="waitlist-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@agency.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="draft-waitlist-input"
                    disabled={isSubmitting}
                  />
                  <button
                    type="submit"
                    className="draft-btn-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Reserving..." : "Join waitlist"}
                  </button>
                </div>
              )}

              {errorMessage && (
                <p className="draft-waitlist-error" role="alert">
                  {errorMessage}
                </p>
              )}

              <div className="draft-hero-actions-meta draft-enter draft-delay-4">
                <a href="#how-it-works" className="draft-text-link">
                  See how it works &rarr;
                </a>
                <span className="draft-waitlist-count">
                  {waitlistCount} on the waitlist
                </span>
              </div>
            </form>
          </div>

          <div className="draft-hero-peek draft-enter draft-delay-5">
            <HeroDemoPanel />
          </div>
        </div>
      </header>

      <main>
        <HowItWorksSection />
        <ShowcaseSection />
        <PricingSection />
        <FaqSection />
        <CtaSection onJoinWaitlist={scrollToWaitlist} />
      </main>

      <FooterStrip />
    </div>
  );
}
