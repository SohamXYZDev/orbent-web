import { useEffect, useRef, useState, FormEvent } from "react";
import { Link } from "react-router-dom";
import { MotionConfig, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import "../styles/draft.css";
import "../components/draft/draftSections.css";
import {
  HeroDemoPanel,
  HowItWorksSection,
  ShowcaseSection,
  PricingSection,
  FaqSection,
  CtaSection,
  FooterStrip,
} from "../components/draft";

const WAITLIST_API = "https://www.sohamxyz.com/api/orbent-waitlist";
const SPRING = { type: "spring" as const, stiffness: 360, damping: 28 };

export default function Draft() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [waitlistCount, setWaitlistCount] = useState(150);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(WAITLIST_API)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data.count === "number") {
          setWaitlistCount(data.count);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  function focusWaitlist() {
    inputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => inputRef.current?.focus(), 250);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@")) {
      setStatus("error");
      setFeedback("Enter a valid work email.");
      return;
    }

    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch(WAITLIST_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, source: "orbent.tech/draft" }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Could not join right now.");
      }
      if (typeof data.count === "number") {
        setWaitlistCount(data.count);
      } else {
        setWaitlistCount((c) => c + 1);
      }
      setStatus("success");
      setFeedback("You're on the waitlist! We'll reach out shortly.");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Could not join right now.");
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="orbent-draft">
        <header className="draft-wrap draft-nav">
          <Link to="/draft" className="draft-brand">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9.5" stroke="#890620" strokeWidth="2.5" />
              <circle cx="15" cy="9" r="3" fill="#890620" />
            </svg>
            <span>Orbent</span>
          </Link>
          <Link to="/" className="draft-nav-link">
            Live site &rarr;
          </Link>
        </header>

        <main>
          <section className="draft-hero">
            <div className="draft-wrap draft-hero-grid">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={SPRING}
              >
                <h1 className="draft-h1">
                  Three channels.{" "}
                  <span className="draft-h1-accent">Active buyers only.</span>
                </h1>
                <p className="draft-sub">
                  Orbent monitors Reddit, X, and LinkedIn read-only to surface B2B buyers and write peer openers.
                </p>

                <form className="draft-waitlist-form" onSubmit={handleSubmit} noValidate>
                  <input
                    ref={inputRef}
                    id="waitlist-email"
                    type="email"
                    className="draft-input"
                    placeholder="you@agency.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-label="Work email"
                  />
                  <button
                    type="submit"
                    className="tactile-btn"
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? "Joining..." : "Join waitlist"}
                    <ArrowRight size={16} />
                  </button>
                </form>

                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`draft-feedback ${
                      status === "success" ? "draft-feedback-ok" : "draft-feedback-err"
                    }`}
                  >
                    {feedback}
                  </motion.div>
                )}

                <div className="draft-meta-row">
                  <span>
                    <span className="draft-dot-live" />
                    {waitlistCount} on the waitlist
                  </span>
                  <span>Zero LinkedIn ban risk</span>
                </div>
              </motion.div>

              <HeroDemoPanel />
            </div>
          </section>

          <HowItWorksSection />
          <ShowcaseSection />
          <PricingSection onSelectPlan={focusWaitlist} />
          <FaqSection />
          <CtaSection onJoinWaitlist={focusWaitlist} />
        </main>

        <FooterStrip />
      </div>
    </MotionConfig>
  );
}
