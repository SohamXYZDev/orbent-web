import React, { useState } from "react";
import "./draftSections.css";

export function HowItWorksSection() {
  const [copied, setCopied] = useState(false);

  const openerText =
    "Saw your Q2 note on paid + outbound, K. We help B2B SaaS teams around 40-50 people rebuild attribution before scaling spend. Happy to share the three-step audit we use if useful.";

  function handleCopyOpener() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(openerText).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section
      id="how-it-works"
      className="orbent-grid-section"
      style={{ paddingTop: "64px", paddingBottom: "64px" }}
      aria-labelledby="hiw-heading"
    >
      <div className="orbent-grid-left">
        <h2
          id="hiw-heading"
          data-reveal=""
          style={{
            fontSize: "27px",
            fontWeight: 500,
            lineHeight: 1.25,
            letterSpacing: "-0.01em",
            color: "var(--ink, #181715)",
            margin: 0,
          }}
        >
          How it works
        </h2>
      </div>

      <div className="orbent-grid-right">
        <div className="orbent-hiw-column">

        {/* Exchange 1 */}
        <div className="orbent-hiw-exchange" data-reveal="">
          <p
            style={{
              fontSize: "20px",
              fontWeight: 500,
              lineHeight: 1.4,
              color: "var(--ink, #181715)",
              margin: 0,
            }}
          >
            First, name your service and the buyers you want to meet.
          </p>

          <div className="orbent-hiw-call">
            <div
              style={{
                fontSize: "14px",
                color: "#55544e",
                marginBottom: "6px",
              }}
            >
              Offer &amp; buyer criteria
            </div>
            <div
              style={{
                fontSize: "16px",
                lineHeight: 1.5,
                color: "var(--ink, #181715)",
              }}
            >
              Technical B2B SEO &amp; Webflow retainers ($4k–$10k/mo) · SaaS
              founders &amp; VPs of Growth
            </div>
          </div>

          <div className="orbent-hiw-response">
            <div
              data-ui="hiw-index"
              style={{
                padding: "16px",
                borderRadius: "12px",
                backgroundColor: "#ffffff",
                minHeight: "224px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "10px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#1f201d",
                  }}
                >
                  Read-only streams active
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    backgroundColor: "#dcfae5",
                    color: "#04250e",
                    padding: "2px 8px",
                    borderRadius: "999px",
                  }}
                >
                  Zero account risk
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {[
                  { ch: "Reddit", detail: "r/SaaS, r/forhire, r/marketing", count: "58 phrases" },
                  { ch: "X", detail: "Founder & operator threads", count: "46 phrases" },
                  { ch: "LinkedIn", detail: "Agency RFP & vendor asks", count: "38 phrases" },
                ].map((row) => (
                  <div
                    key={row.ch}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "7px 10px",
                      borderRadius: "8px",
                      backgroundColor: "#f9f9f9",
                      border: "1px solid #eaeaea",
                      fontSize: "14px",
                    }}
                  >
                    <span style={{ color: "#1f201d", fontWeight: 500 }}>
                      {row.ch} · <span style={{ fontWeight: 400, color: "#55544e" }}>{row.detail}</span>
                    </span>
                    <span style={{ color: "#55544e", fontVariantNumeric: "tabular-nums" }}>
                      {row.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Exchange 2 */}
        <div className="orbent-hiw-exchange" data-reveal="">
          <p
            style={{
              fontSize: "20px",
              fontWeight: 500,
              lineHeight: 1.4,
              color: "var(--ink, #181715)",
              margin: 0,
            }}
          >
            Second, watch the gatekeeper drop job ads and self-promotion.
          </p>

          <div className="orbent-hiw-call">
            <div
              style={{
                fontSize: "14px",
                color: "#55544e",
                marginBottom: "6px",
              }}
            >
              Semantic filter threshold
            </div>
            <div
              style={{
                fontSize: "16px",
                lineHeight: 1.5,
                color: "var(--ink, #181715)",
              }}
            >
              Commercial intent &gt;= 7.5 · Drop W2 resumes, agency pitches, and
              free-advice requests
            </div>
          </div>

          <div className="orbent-hiw-response">
            <div
              data-ui="hiw-gatekeeper"
              style={{
                padding: "16px",
                borderRadius: "12px",
                backgroundColor: "#ffffff",
                minHeight: "236px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "8px",
              }}
            >
              <div style={{ fontSize: "14px", fontWeight: 600, color: "#1f201d" }}>
                Semantic gatekeeper log
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "10px",
                  fontSize: "14px",
                }}
              >
                <span style={{ color: "#55544e" }}>
                  &ldquo;[For Hire] React dev seeking W2 role&rdquo;
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    fontVariantNumeric: "tabular-nums",
                    backgroundColor: "#fdecea",
                    color: "#7a1d14",
                    padding: "2px 8px",
                    borderRadius: "999px",
                    whiteSpace: "nowrap",
                  }}
                >
                  1.8 · Dropped
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "10px",
                  fontSize: "14px",
                }}
              >
                <span style={{ color: "#55544e" }}>
                  &ldquo;Comment GROWTH for our agency PDF&rdquo;
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    fontVariantNumeric: "tabular-nums",
                    backgroundColor: "#fdecea",
                    color: "#7a1d14",
                    padding: "2px 8px",
                    borderRadius: "999px",
                    whiteSpace: "nowrap",
                  }}
                >
                  1.2 · Dropped
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "10px",
                  fontSize: "14px",
                }}
              >
                <span style={{ color: "#55544e" }}>
                  &ldquo;Best free tool for cold email replies?&rdquo;
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    fontVariantNumeric: "tabular-nums",
                    backgroundColor: "#fdecea",
                    color: "#7a1d14",
                    padding: "2px 8px",
                    borderRadius: "999px",
                    whiteSpace: "nowrap",
                  }}
                >
                  3.1 · Dropped
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "10px",
                  fontSize: "14px",
                  paddingTop: "6px",
                  borderTop: "1px solid #f3f3f3",
                }}
              >
                <span style={{ color: "#1f201d", fontWeight: 500 }}>
                  &ldquo;Need B2B paid + outbound agency before Q2&rdquo;
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    fontVariantNumeric: "tabular-nums",
                    backgroundColor: "#dcfae5",
                    color: "#04250e",
                    padding: "2px 8px",
                    borderRadius: "999px",
                    whiteSpace: "nowrap",
                  }}
                >
                  8.9 · Passed
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Exchange 3: breaks out wider at 760px */}
        <div className="orbent-hiw-exchange" data-reveal="">
          <p
            style={{
              fontSize: "20px",
              fontWeight: 500,
              lineHeight: 1.4,
              color: "var(--ink, #181715)",
              margin: 0,
            }}
          >
            Third, receive the qualified buyer and a peer opener ready to send.
          </p>

          <div className="orbent-hiw-call">
            <div
              style={{
                fontSize: "14px",
                color: "#55544e",
                marginBottom: "6px",
              }}
            >
              Delivery destination
            </div>
            <div
              style={{
                fontSize: "16px",
                lineHeight: 1.5,
                color: "var(--ink, #181715)",
              }}
            >
              Slack #new-leads · Real-time alert with verified profile &amp;
              context-aware reply
            </div>
          </div>
        </div>
      </div>

      <div className="orbent-hiw-response-wide" data-reveal="">
        <div
          data-ui="hiw-deliverable"
          style={{
            padding: "20px",
            borderRadius: "16px",
            backgroundColor: "#ffffff",
            minHeight: "220px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
            alignItems: "start",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "8px",
                marginBottom: "8px",
              }}
            >
              <span
                style={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#1f201d",
                }}
              >
                K Sundaram · Kodesoft
              </span>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 500,
                  fontVariantNumeric: "tabular-nums",
                  backgroundColor: "#dcfae5",
                  color: "#04250e",
                  padding: "2px 8px",
                  borderRadius: "999px",
                  whiteSpace: "nowrap",
                }}
              >
                8.9 Intent
              </span>
            </div>
            <p
              style={{
                margin: "0 0 10px 0",
                fontSize: "14px",
                lineHeight: 1.5,
                color: "#1f201d",
              }}
            >
              &ldquo;Evaluating B2B demand-gen agencies to take over paid +
              outbound before Q2. Need a team that has scaled Series A SaaS.&rdquo;
            </p>
            <div style={{ fontSize: "14px", color: "#55544e" }}>
              LinkedIn · 45 employees · Posted 11m ago
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#f9f9f9",
              border: "1px solid #eaeaea",
              borderRadius: "12px",
              padding: "14px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "8px",
              }}
            >
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#55544e",
                }}
              >
                Suggested peer opener
              </span>
              <button
                type="button"
                onClick={handleCopyOpener}
                style={{
                  border: "1px solid #d9d9d6",
                  backgroundColor: "#ffffff",
                  color: "#1f201d",
                  borderRadius: "6px",
                  padding: "4px 10px",
                  fontSize: "14px",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                {copied ? "Copied" : "Copy opener"}
              </button>
            </div>
            <p
              style={{
                margin: 0,
                fontSize: "14px",
                lineHeight: 1.5,
                color: "#1f201d",
              }}
            >
              {openerText}
            </p>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
