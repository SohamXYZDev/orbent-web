import { motion } from "framer-motion";
import { Check } from "lucide-react";

const PLANS = [
  {
    name: "Founding Partner",
    price: "$500",
    period: "/mo",
    note: "3 founding agency seats only.",
    featured: true,
    items: [
      "Reddit, X & LinkedIn monitoring",
      "Weekly Slack or Sheet delivery",
      "Custom peer openers per thread",
    ],
    cta: "Claim founding seat",
  },
  {
    name: "Standard DFY",
    price: "$1,000",
    period: "/mo",
    note: "Full done-for-you agency pipeline.",
    featured: false,
    items: [
      "Custom Boolean + deep scoring",
      "Verified email enrichment",
      "Smartlead campaign sync",
    ],
    cta: "Join waitlist",
  },
  {
    name: "Self-Serve",
    price: "$120",
    period: "/mo",
    note: "Curated niche packs (Phase 2).",
    featured: false,
    items: [
      "Pre-vetted B2B niche feeds",
      "Daily Slack & email digest",
      "Zero setup required",
    ],
    cta: "Reserve early access",
  },
];

const SPRING = { type: "spring" as const, stiffness: 360, damping: 28 };

export function PricingSection({ onSelectPlan }: { onSelectPlan?: () => void }) {
  return (
    <section id="pricing" className="draft-section">
      <div className="draft-wrap">
        <motion.div
          initial={{ opacity: 1, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={SPRING}
        >
          <h2 className="draft-h2">Simple, transparent pricing</h2>
          <p className="draft-lead">
            One closed agency project pays for a full year of Orbent.
          </p>
        </motion.div>

        <div className="pr-grid">
          {PLANS.map((plan, idx) => (
            <motion.div
              key={plan.name}
              className={`pr-card ${plan.featured ? "pr-card-featured" : ""}`}
              initial={{ opacity: 1, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ ...SPRING, delay: idx * 0.06 }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                    gap: 8,
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-display)",
                      fontWeight: 800,
                      fontSize: 19,
                    }}
                  >
                    {plan.name}
                  </h3>
                  {plan.featured && (
                    <span className="ui-chip-good">3 seats</span>
                  )}
                </div>

                <div style={{ marginTop: 14, display: "flex", alignItems: "baseline", gap: 4 }}>
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 800,
                      fontSize: 36,
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {plan.price}
                  </span>
                  <span style={{ fontSize: 15, color: "var(--muted)", fontWeight: 600 }}>
                    {plan.period}
                  </span>
                </div>

                <p style={{ margin: "6px 0 0", fontSize: 14, color: "var(--muted)" }}>
                  {plan.note}
                </p>

                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "18px 0 0",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  {plan.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        fontSize: 14.5,
                        color: "var(--ink)",
                        fontWeight: 500,
                      }}
                    >
                      <Check size={15} color="#890620" style={{ flexShrink: 0 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={onSelectPlan}
                className={`tactile-btn ${plan.featured ? "" : "tactile-btn-light"}`}
                style={{ width: "100%" }}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
