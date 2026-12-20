import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";

interface FeedRow {
  id: string;
  author: string;
  platform: string;
  quote: string;
  score: number;
  tag: string;
  isBuyer: boolean;
}

const STREAM_ROWS: FeedRow[] = [
  {
    id: "kodesoft",
    author: "K Sundaram @ Kodesoft",
    platform: "LinkedIn",
    quote: "Looking for reliable small and mid-sized dev agencies for upcoming web and mobile builds.",
    score: 8.9,
    tag: "Active RFP",
    isBuyer: true,
  },
  {
    id: "ottopk",
    author: "@OttoPK",
    platform: "X",
    quote: "Already got environment stuff done and need a reliable dev to continue to update and maintain.",
    score: 8.4,
    tag: "Vendor ask",
    isBuyer: true,
  },
  {
    id: "w2-noise",
    author: "Hiring Desk",
    platform: "X",
    quote: "REMOTE FULL-TIME REACT ENGINEER ($240K/yr) — apply via Careers page.",
    score: 1.8,
    tag: "W2 Job Ad",
    isBuyer: false,
  },
  {
    id: "self-promo",
    author: "GrowthShop",
    platform: "LinkedIn",
    quote: "Comment GROWTH for our cold email agency PDF! Zero upfront fees!",
    score: 1.2,
    tag: "Self-promo",
    isBuyer: false,
  },
];

const SPRING = { type: "spring" as const, stiffness: 380, damping: 28 };

export function HeroDemoPanel() {
  const [filterMode, setFilterMode] = useState<"buyers" | "all">("buyers");
  const visibleRows = filterMode === "buyers" ? STREAM_ROWS.filter((r) => r.isBuyer) : STREAM_ROWS;

  return (
    <motion.div
      data-ui="hero-triage"
      className="ui-panel"
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={SPRING}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          marginBottom: 14,
        }}
      >
        <div className="ui-segmented" role="tablist" aria-label="Filter stream">
          {[
            { id: "buyers" as const, label: "Buyers >= 7.5" },
            { id: "all" as const, label: "All raw posts" },
          ].map((tab) => {
            const active = filterMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-active={active}
                className="ui-seg-btn"
                onClick={() => setFilterMode(tab.id)}
              >
                {active && (
                  <motion.span
                    layoutId="hero-filter-pill"
                    className="ui-seg-pill"
                    transition={SPRING}
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        <span style={{ fontSize: 12.5, fontWeight: 700, color: "var(--muted)" }}>
          {filterMode === "buyers" ? "2 buyers kept · 2 dropped" : "4 raw posts"}
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleRows.map((row) => (
            <motion.div
              key={row.id}
              layout
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: row.isBuyer ? 1 : 0.72, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24, scale: 0.94 }}
              transition={SPRING}
              className="ui-lead-card"
            >
              <div className="ui-lead-top">
                <span className="ui-lead-who">
                  {row.author}{" "}
                  <span className="ui-lead-platform">· {row.platform}</span>
                </span>
                <span className={row.isBuyer ? "ui-chip-good" : "ui-chip-drop"}>
                  {row.isBuyer ? (
                    <CheckCircle2 size={12} style={{ display: "inline", marginRight: 4, verticalAlign: "-1px" }} />
                  ) : (
                    <XCircle size={12} style={{ display: "inline", marginRight: 4, verticalAlign: "-1px" }} />
                  )}
                  {row.score.toFixed(1)} · {row.tag}
                </span>
              </div>
              <p className="ui-lead-quote">{row.quote}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
