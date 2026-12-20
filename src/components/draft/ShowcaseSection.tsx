import React, { useState } from "react";
import "./draftSections.css";

interface ShowcaseItem {
  id: string;
  shortLabel: string;
  name: string;
  captionLine1: string;
  captionLine2: string;
  renderPanel: () => React.ReactNode;
}

export function ShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openerTone, setOpenerTone] = useState<"peer" | "direct">("peer");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const items: ShowcaseItem[] = [
    {
      id: "linkedin-rfp",
      shortLabel: "LinkedIn RFP",
      name: "LinkedIn Agency RFP",
      captionLine1: "K Sundaram @ Kodesoft, 45 employees.",
      captionLine2: "Scored 8.9 for an explicit Q2 retainer trigger.",
      renderPanel: () => (
        <div
          data-ui="showcase-linkedin"
          style={{ padding: "20px", borderRadius: "16px" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "12px",
              gap: "8px",
            }}
          >
            <div>
              <div
                style={{ fontSize: "16px", fontWeight: 600, color: "#1f201d" }}
              >
                K Sundaram
              </div>
              <div style={{ fontSize: "14px", color: "#55544e" }}>
                VP Growth @ Kodesoft · LinkedIn
              </div>
            </div>
            <span
              style={{
                fontSize: "14px",
                fontWeight: 500,
                fontVariantNumeric: "tabular-nums",
                backgroundColor: "#dcfae5",
                color: "#04250e",
                padding: "3px 10px",
                borderRadius: "999px",
                whiteSpace: "nowrap",
              }}
            >
              8.9 Intent
            </span>
          </div>
          <p
            style={{
              margin: "0 0 14px 0",
              fontSize: "14px",
              lineHeight: 1.5,
              color: "#1f201d",
            }}
          >
            &ldquo;We are replacing our outbound contractor before Q2. Looking
            for a B2B agency that owns paid search and warm LinkedIn
            together.&rdquo;
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "8px",
              backgroundColor: "#f9f9f9",
              border: "1px solid #eaeaea",
              borderRadius: "10px",
              padding: "10px 12px",
              fontSize: "14px",
            }}
          >
            <div>
              <div style={{ color: "#55544e" }}>Estimated budget</div>
              <div style={{ fontWeight: 600, color: "#1f201d" }}>
                $6,000+/mo
              </div>
            </div>
            <div>
              <div style={{ color: "#55544e" }}>Decision window</div>
              <div style={{ fontWeight: 600, color: "#1f201d" }}>
                Immediate · Q2
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "x-founder",
      shortLabel: "X Founder Ask",
      name: "X Founder Ask",
      captionLine1: "@OttoPK asking peers for a Webflow + SEO shop.",
      captionLine2: "Captured 12 minutes after posting, zero spam.",
      renderPanel: () => (
        <div
          data-ui="showcase-x"
          style={{ padding: "20px", borderRadius: "16px" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "12px",
              gap: "8px",
            }}
          >
            <div>
              <div
                style={{ fontSize: "16px", fontWeight: 600, color: "#1f201d" }}
              >
                @OttoPK
              </div>
              <div style={{ fontSize: "14px", color: "#55544e" }}>
                Founder · X · 12m ago
              </div>
            </div>
            <span
              style={{
                fontSize: "14px",
                fontWeight: 500,
                fontVariantNumeric: "tabular-nums",
                backgroundColor: "#dcfae5",
                color: "#04250e",
                padding: "3px 10px",
                borderRadius: "999px",
                whiteSpace: "nowrap",
              }}
            >
              8.4 Intent
            </span>
          </div>
          <p
            style={{
              margin: "0 0 14px 0",
              fontSize: "14px",
              lineHeight: 1.5,
              color: "#1f201d",
            }}
          >
            &ldquo;Anyone recommend a technical Webflow + SEO shop that
            actually ships fast? Tired of 6-week discovery decks.&rdquo;
          </p>
          <div
            style={{
              backgroundColor: "#f9f9f9",
              border: "1px solid #eaeaea",
              borderRadius: "10px",
              padding: "10px 12px",
              fontSize: "14px",
              color: "#55544e",
              display: "flex",
              justifyContent: "space-between",
              gap: "8px",
            }}
          >
            <span>Signal: Direct referral</span>
            <span style={{ color: "#1f201d", fontWeight: 500 }}>
              3 replies so far
            </span>
          </div>
        </div>
      ),
    },
    {
      id: "reddit-forhire",
      shortLabel: "Reddit Scope",
      name: "Reddit r/forhire Scope",
      captionLine1: "Fixed $8,000 rebuild scoped in r/forhire.",
      captionLine2: "Filtered apart from 38 developer resumes.",
      renderPanel: () => (
        <div
          data-ui="showcase-reddit"
          style={{ padding: "20px", borderRadius: "16px" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "12px",
              gap: "8px",
            }}
          >
            <div>
              <div
                style={{ fontSize: "16px", fontWeight: 600, color: "#1f201d" }}
              >
                r/forhire · [Hiring]
              </div>
              <div style={{ fontSize: "14px", color: "#55544e" }}>
                u/meridian_ops · 19m ago
              </div>
            </div>
            <span
              style={{
                fontSize: "14px",
                fontWeight: 500,
                fontVariantNumeric: "tabular-nums",
                backgroundColor: "#dcfae5",
                color: "#04250e",
                padding: "3px 10px",
                borderRadius: "999px",
                whiteSpace: "nowrap",
              }}
            >
              8.7 Intent
            </span>
          </div>
          <p
            style={{
              margin: "0 0 14px 0",
              fontSize: "14px",
              lineHeight: 1.5,
              color: "#1f201d",
            }}
          >
            &ldquo;Need an experienced SaaS design + Webflow agency for a
            6-week marketing site rebuild. Budget $8,000 fixed.&rdquo;
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: "#f9f9f9",
              border: "1px solid #eaeaea",
              borderRadius: "10px",
              padding: "10px 12px",
              fontSize: "14px",
            }}
          >
            <span style={{ color: "#55544e" }}>Verified [Hiring] tag</span>
            <span
              style={{
                color: "#1f201d",
                fontWeight: 600,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              $8,000 budget
            </span>
          </div>
        </div>
      ),
    },
    {
      id: "gatekeeper-log",
      shortLabel: "Gatekeeper Log",
      name: "Buyer Gatekeeper Log",
      captionLine1: "Every thread is scored before it reaches Slack.",
      captionLine2: "Job seekers and agency promos never pass 7.5.",
      renderPanel: () => (
        <div
          data-ui="showcase-gatekeeper"
          style={{ padding: "20px", borderRadius: "16px" }}
        >
          <div
            style={{
              fontSize: "14px",
              fontWeight: 600,
              color: "#1f201d",
              marginBottom: "10px",
            }}
          >
            Gatekeeper ledger · Last 45m
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {[
              {
                label: "Kodesoft · LinkedIn RFP",
                score: "8.9",
                pass: true,
                tag: "PASS",
              },
              {
                label: "u/dev_lookup · W2 Resume",
                score: "1.8",
                pass: false,
                tag: "DROP",
              },
              {
                label: "GrowthLab · Agency Promo",
                score: "1.2",
                pass: false,
                tag: "DROP",
              },
              {
                label: "@OttoPK · Vendor Ask",
                score: "8.4",
                pass: true,
                tag: "PASS",
              },
            ].map((row) => (
              <div
                key={row.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "8px 10px",
                  borderRadius: "8px",
                  backgroundColor: row.pass ? "#f9f9f9" : "#ffffff",
                  border: "1px solid #eaeaea",
                  fontSize: "14px",
                  gap: "8px",
                }}
              >
                <span style={{ color: row.pass ? "#1f201d" : "#55544e" }}>
                  {row.label}
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    fontVariantNumeric: "tabular-nums",
                    padding: "2px 8px",
                    borderRadius: "999px",
                    whiteSpace: "nowrap",
                    backgroundColor: row.pass ? "#dcfae5" : "#fdecea",
                    color: row.pass ? "#04250e" : "#7a1d14",
                  }}
                >
                  {row.score} · {row.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "peer-opener",
      shortLabel: "Peer Opener",
      name: "Peer Opener Composer",
      captionLine1: "Drafted from the buyer's exact words.",
      captionLine2: "Sounds like a founder, never a cold sequence.",
      renderPanel: () => {
        const text =
          openerTone === "peer"
            ? "Saw your note on replacing your outbound contractor before Q2, K. We just helped a 40-person SaaS team unify paid search and warm LinkedIn replies. Happy to send our 1-page teardown."
            : "K, we run combined paid search + warm outbound retainers for Series A B2B teams ($6k/mo). Open to a 10-minute look at how we structure Q2 handoffs?";
        return (
          <div
            data-ui="showcase-composer"
            style={{ padding: "20px", borderRadius: "16px" }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "10px",
                gap: "8px",
              }}
            >
              <span
                style={{ fontSize: "14px", fontWeight: 600, color: "#1f201d" }}
              >
                Reply to K Sundaram
              </span>
              <div style={{ display: "flex", gap: "4px" }}>
                {(["peer", "direct"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setOpenerTone(t)}
                    style={{
                      border: "1px solid #d9d9d6",
                      borderRadius: "999px",
                      padding: "3px 10px",
                      fontSize: "14px",
                      fontWeight: 500,
                      cursor: "pointer",
                      backgroundColor:
                        openerTone === t ? "#1f201d" : "#ffffff",
                      color: openerTone === t ? "#ffffff" : "#55544e",
                    }}
                  >
                    {t === "peer" ? "Peer note" : "Direct"}
                  </button>
                ))}
              </div>
            </div>
            <p
              style={{
                margin: "0 0 12px 0",
                fontSize: "14px",
                lineHeight: 1.5,
                color: "#1f201d",
                backgroundColor: "#f9f9f9",
                border: "1px solid #eaeaea",
                borderRadius: "10px",
                padding: "12px",
              }}
            >
              {text}
            </p>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button
                type="button"
                onClick={() => {
                  if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(text).catch(() => {});
                  }
                  setCopiedId("peer-opener");
                  setTimeout(() => setCopiedId(null), 1600);
                }}
                style={{
                  border: "none",
                  backgroundColor: "#1f201d",
                  color: "#ffffff",
                  borderRadius: "6px",
                  padding: "6px 14px",
                  fontSize: "14px",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                {copiedId === "peer-opener" ? "Copied" : "Copy opener"}
              </button>
            </div>
          </div>
        );
      },
    },
  ];

  const activeItem = items[activeIndex];

  return (
    <section
      id="showcase"
      className="orbent-showcase-field"
      aria-labelledby="showcase-sr-heading"
    >
      <h2
        id="showcase-sr-heading"
        style={{
          position: "absolute",
          width: "1px",
          height: "1px",
          overflow: "hidden",
          clip: "rect(0, 0, 0, 0)",
          whiteSpace: "nowrap",
        }}
      >
        Product showcase
      </h2>

      <div className="orbent-showcase-inner">
        <div>
          <div className="orbent-showcase-tabs" role="tablist">
            {items.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className="orbent-draft-btn"
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    border: "none",
                    borderRadius: "4px",
                    padding: "5px 10px",
                    fontSize: "14px",
                    fontWeight: 400,
                    cursor: "pointer",
                    backgroundColor: selected ? "#e8e8e3" : "#2a2926",
                    color: selected ? "#181715" : "#d0cfc8",
                    transition: "background-color 0.2s ease, color 0.2s ease",
                  }}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>

          <div data-reveal="">{activeItem.renderPanel()}</div>
        </div>

        <div aria-live="polite">
          <div
            style={{
              fontSize: "27px",
              fontWeight: 400,
              lineHeight: 1.25,
              color: "#e8e8e3",
              marginBottom: "10px",
            }}
          >
            {activeItem.name}
          </div>
          <p
            style={{
              margin: 0,
              fontSize: "16px",
              lineHeight: 1.55,
              color: "#d0cfc8",
              maxWidth: "26ch",
            }}
          >
            {activeItem.captionLine1}
            <br />
            {activeItem.captionLine2}
          </p>

          <div className="orbent-showcase-controls">
            <button
              type="button"
              className="orbent-draft-btn"
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              disabled={activeIndex === 0}
              style={{
                background: "transparent",
                border: "none",
                padding: "4px 0",
                color: activeIndex === 0 ? "#a8a69e" : "#e8e8e3",
                fontSize: "14px",
                cursor: activeIndex === 0 ? "default" : "pointer",
              }}
            >
              &larr; Previous
            </button>
            <span
              style={{
                fontSize: "14px",
                color: "#c8c7c0",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              className="orbent-draft-btn"
              onClick={() =>
                setActiveIndex((i) => Math.min(items.length - 1, i + 1))
              }
              disabled={activeIndex === items.length - 1}
              style={{
                background: "transparent",
                border: "none",
                padding: "4px 0",
                color:
                  activeIndex === items.length - 1 ? "#a8a69e" : "#e8e8e3",
                fontSize: "14px",
                cursor:
                  activeIndex === items.length - 1 ? "default" : "pointer",
              }}
            >
              Next &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
