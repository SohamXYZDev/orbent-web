import React, { useState } from "react";
import "./draftSections.css";

interface TriagePost {
  id: string;
  author: string;
  channel: string;
  score: number;
  isBuyer: boolean;
  reason: string;
  excerpt: string;
}

const TRIAGE_POSTS: TriagePost[] = [
  {
    id: "kodesoft",
    author: "K Sundaram @ Kodesoft",
    channel: "LinkedIn",
    score: 8.9,
    isBuyer: true,
    reason: "Active RFP",
    excerpt:
      "Evaluating B2B demand-gen agencies to take over paid + outbound before Q2.",
  },
  {
    id: "ottopk",
    author: "@OttoPK",
    channel: "X",
    score: 8.4,
    isBuyer: true,
    reason: "Vendor ask",
    excerpt:
      "Anyone recommend a technical Webflow + SEO shop that actually ships fast?",
  },
  {
    id: "w2-resume",
    author: "r/forhire · u/dev_lookup",
    channel: "Reddit",
    score: 1.8,
    isBuyer: false,
    reason: "W2 job seeker",
    excerpt:
      "[For Hire] Junior React developer seeking full-time remote W2 role, $45/hr.",
  },
  {
    id: "agency-promo",
    author: "GrowthLab Agency",
    channel: "LinkedIn",
    score: 1.2,
    isBuyer: false,
    reason: "Self-promo",
    excerpt:
      "We scaled 40 SaaS brands to $1M ARR! Comment GROWTH for our free playbook.",
  },
  {
    id: "free-advice",
    author: "@founder_notes",
    channel: "X",
    score: 3.1,
    isBuyer: false,
    reason: "No budget",
    excerpt:
      "What is everyone using for free cold-email reply tracking these days?",
  },
];

export function HeroDemoPanel() {
  const [filterMode, setFilterMode] = useState<"filtered" | "all">("filtered");

  const visiblePosts =
    filterMode === "filtered"
      ? TRIAGE_POSTS.filter((p) => p.isBuyer)
      : TRIAGE_POSTS;

  const droppedCount = TRIAGE_POSTS.filter((p) => !p.isBuyer).length;

  return (
    <div
      data-ui="hero-triage"
      style={{
        width: "100%",
        maxWidth: "420px",
        backgroundColor: "#dcdcd6",
        border: "1px solid #c9c9c1",
        borderRadius: "14px",
        padding: "14px",
      }}
      aria-label="Orbent live buyer triage preview"
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px",
          marginBottom: "10px",
        }}
      >
        <div
          role="tablist"
          aria-label="Triage view mode"
          style={{
            display: "inline-flex",
            backgroundColor: "#e8e8e3",
            border: "1px solid #d0d0c8",
            borderRadius: "999px",
            padding: "3px",
            gap: "2px",
          }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={filterMode === "all"}
            onClick={() => setFilterMode("all")}
            style={{
              border: "none",
              borderRadius: "999px",
              padding: "5px 12px",
              fontSize: "14px",
              fontWeight: 500,
              whiteSpace: "nowrap",
              cursor: "pointer",
              backgroundColor: filterMode === "all" ? "#1f201d" : "transparent",
              color: filterMode === "all" ? "#ffffff" : "#55544e",
              transition: "background-color 0.2s ease, color 0.2s ease",
            }}
          >
            All posts
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filterMode === "filtered"}
            onClick={() => setFilterMode("filtered")}
            style={{
              border: "none",
              borderRadius: "999px",
              padding: "5px 12px",
              fontSize: "14px",
              fontWeight: 500,
              whiteSpace: "nowrap",
              cursor: "pointer",
              backgroundColor:
                filterMode === "filtered" ? "#1f201d" : "transparent",
              color: filterMode === "filtered" ? "#ffffff" : "#55544e",
              transition: "background-color 0.2s ease, color 0.2s ease",
            }}
          >
            Buyers &gt;= 7.5
          </button>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: "14px",
          color: "#55544e",
          marginBottom: "8px",
          padding: "0 2px",
        }}
      >
        <span>
          {filterMode === "filtered"
            ? `${visiblePosts.length} buyers · ${droppedCount} noise dropped`
            : `${TRIAGE_POSTS.length} raw posts · ${droppedCount} noise visible`}
        </span>
        <span style={{ fontVariantNumeric: "tabular-nums" }}>
          {filterMode === "filtered" ? "Signal 100%" : "Noise 60%"}
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {visiblePosts.map((post) => (
          <div
            key={post.id}
            style={{
              backgroundColor: post.isBuyer ? "#ffffff" : "#f5f5f2",
              border: "1px solid #eaeaea",
              borderRadius: "10px",
              padding: "11px 12px",
              opacity: post.isBuyer ? 1 : 0.82,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "8px",
                marginBottom: "4px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  minWidth: 0,
                  overflow: "hidden",
                }}
              >
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#1f201d",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {post.author}
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    color: "#55544e",
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                  }}
                >
                  · {post.channel}
                </span>
              </div>

              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 500,
                  fontVariantNumeric: "tabular-nums",
                  padding: "2px 8px",
                  borderRadius: "999px",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                  backgroundColor: post.isBuyer ? "#dcfae5" : "#fdecea",
                  color: post.isBuyer ? "#04250e" : "#7a1d14",
                }}
              >
                {post.score.toFixed(1)} · {post.reason}
              </span>
            </div>

            <p
              style={{
                margin: 0,
                fontSize: "14px",
                lineHeight: 1.45,
                color: "#1f201d",
              }}
            >
              {post.excerpt}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
