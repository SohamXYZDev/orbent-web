import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check } from "lucide-react";

const TABS = [
  {
    id: "linkedin",
    label: "LinkedIn",
    headline: "Catch agency RFPs without risking a ban",
    summary: "100% read-only discovery—never plug in your LinkedIn cookies or run spammy auto-DM bots.",
    author: "K Sundaram · Co-Founder @ Kodesoft",
    score: "8.9 Intent",
    quote: "\"Looking for Digital Agencies & Development Teams for upcoming web and mobile application projects.\"",
    opener: "Saw your post vetting small dev teams for upcoming web/mobile builds—happy to share 2 relevant case studies if helpful.",
  },
  {
    id: "x",
    label: "X (Twitter)",
    headline: "Spot founders replacing stalled shops",
    summary: "Boolean searches isolate real founders mid-frustration before 20 agencies flood their replies.",
    author: "@OttoPK · Founder",
    score: "8.4 Intent",
    quote: "\"Already got environment stuff done and need a reliable dev to continue to update and maintain.\"",
    opener: "Happy to look at what's left post-setup if you want someone steady owning upkeep—what stack is it built on?",
  },
  {
    id: "reddit",
    label: "Reddit",
    headline: "Filter r/forhire & B2B subs cleanly",
    summary: "Separates real scoped budgets from $15 hobbyist requests and developer self-promotion.",
    author: "u/saas_founder · r/forhire",
    score: "8.8 Intent",
    quote: "\"Budget $6k–$8k for Next.js + Supabase MVP. Need an agency or senior team ready this week.\"",
    opener: "Read your Next.js + Supabase scope—we've shipped three similar builds recently. Want a quick 2-min Loom breakdown?",
  },
];

const SPRING = { type: "spring" as const, stiffness: 360, damping: 28 };

export function ShowcaseSection() {
  const [tabId, setTabId] = useState("linkedin");
  const [copied, setCopied] = useState(false);
  const current = TABS.find((t) => t.id === tabId) || TABS[0];

  function handleCopy() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(current.opener).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section id="showcase" className="draft-section-wine">
      <div className="draft-wrap">
        <motion.div
          initial={{ opacity: 1, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={SPRING}
        >
          <h2 className="draft-h2">One stream across every channel</h2>
          <p className="draft-lead">
            Click a network to inspect what lands in your feed.
          </p>
        </motion.div>

        <div className="sc-tabs" role="tablist" aria-label="Channel showcase">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={t.id === tabId}
              data-active={t.id === tabId}
              className="sc-tab"
              onClick={() => {
                setTabId(t.id);
                setCopied(false);
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="sc-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              data-ui={`showcase-${current.id}`}
              className="ui-panel"
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={SPRING}
              style={{ padding: 20 }}
            >
              <div className="ui-lead-card" style={{ marginBottom: 12 }}>
                <div className="ui-lead-top">
                  <span className="ui-lead-who">{current.author}</span>
                  <span className="ui-chip-good">{current.score}</span>
                </div>
                <p className="ui-lead-quote">{current.quote}</p>
              </div>

              <div className="ui-lead-card" style={{ background: "#faf6f3" }}>
                <div className="ui-lead-top">
                  <span className="ui-lead-who">Suggested peer opener</span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      border: "1px solid var(--line)",
                      background: "#ffffff",
                      color: "var(--ink)",
                      borderRadius: 8,
                      padding: "4px 10px",
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
                <p className="ui-lead-quote">{current.opener}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id + "-copy"}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={SPRING}
            >
              <h3
                style={{
                  margin: 0,
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: "clamp(1.4rem, 2.2vw, 1.85rem)",
                  lineHeight: 1.15,
                  color: "#faf6f3",
                }}
              >
                {current.headline}
              </h3>
              <p
                style={{
                  margin: "12px 0 0",
                  fontSize: 16,
                  lineHeight: 1.55,
                  color: "#d4c0c4",
                  maxWidth: "38ch",
                }}
              >
                {current.summary}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
