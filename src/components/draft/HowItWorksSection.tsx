import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Radar, Filter, Send } from "lucide-react";

const STEPS = [
  {
    id: "niche",
    num: "1",
    title: "Set your agency offer",
    desc: "One ICP sentence and ticket floor. Zero fragile keyword spam.",
    icon: Radar,
    panelTitle: "Active streams · Read-only",
    badge: "Zero ban risk",
    rows: [
      { label: "Reddit", detail: "r/forhire · r/SaaS · r/webdev", status: "Live" },
      { label: "X (Twitter)", detail: "Founder vendor asks & RFPs", status: "Live" },
      { label: "LinkedIn", detail: "Agency outsourcing posts", status: "Live" },
    ],
  },
  {
    id: "filter",
    num: "2",
    title: "Drop 90% noise automatically",
    desc: "Our gatekeeper strips W2 job ads, self-promo, and free advice.",
    icon: Filter,
    panelTitle: "Buyer gatekeeper log",
    badge: ">= 7.5 only",
    rows: [
      { label: "1.8 · Dropped", detail: "\"[For Hire] React dev seeking full-time W2 role\"", status: "Rejected" },
      { label: "1.2 · Dropped", detail: "\"Comment GROWTH for our cold email agency PDF\"", status: "Rejected" },
      { label: "8.9 · Passed", detail: "\"Looking for dev agency partners for upcoming builds\"", status: "Qualified" },
    ],
  },
  {
    id: "deliver",
    num: "3",
    title: "Reply with a human opener",
    desc: "Qualified buyers land in Slack or Sheets with a tailored peer line.",
    icon: Send,
    panelTitle: "Slack #new-leads · Ready to send",
    badge: "8.9 Intent",
    rows: [
      { label: "Buyer", detail: "K Sundaram · Co-Founder @ Kodesoft (LinkedIn)", status: "Verified" },
      { label: "Opener", detail: "\"Saw you're vetting dev partners for web/mobile builds—happy to send 2 shipped SaaS links if helpful.\"", status: "Drafted" },
    ],
  },
];

const SPRING = { type: "spring" as const, stiffness: 360, damping: 28 };

export function HowItWorksSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STEPS[activeIndex];

  return (
    <section id="how-it-works" className="draft-section">
      <div className="draft-wrap">
        <motion.div
          initial={{ opacity: 1, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={SPRING}
        >
          <h2 className="draft-h2">How Orbent works</h2>
          <p className="draft-lead">
            From noisy public feeds to warm agency calls in three steps.
          </p>
        </motion.div>

        <div className="hiw-shell">
          <div className="hiw-steps">
            {STEPS.map((step, idx) => {
              const active = idx === activeIndex;
              return (
                <motion.button
                  key={step.id}
                  type="button"
                  data-active={active}
                  className="hiw-step-btn"
                  onClick={() => setActiveIndex(idx)}
                  whileTap={{ scale: 0.99 }}
                >
                  <span className="hiw-step-num">{step.num}</span>
                  <div>
                    <h3 className="hiw-step-title">{step.title}</h3>
                    <p className="hiw-step-desc">{step.desc}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              data-ui={`how-step-${current.id}`}
              className="ui-panel"
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={SPRING}
              style={{ padding: 20 }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                  marginBottom: 14,
                }}
              >
                <span style={{ fontWeight: 700, fontSize: 14, color: "var(--ink)" }}>
                  {current.panelTitle}
                </span>
                <span className="ui-chip-good">{current.badge}</span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {current.rows.map((r) => (
                  <div key={r.label} className="ui-lead-card">
                    <div className="ui-lead-top">
                      <span className="ui-lead-who">{r.label}</span>
                      <span
                        className={r.status === "Rejected" ? "ui-chip-drop" : "ui-chip-good"}
                      >
                        {r.status}
                      </span>
                    </div>
                    <p className="ui-lead-quote">{r.detail}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
