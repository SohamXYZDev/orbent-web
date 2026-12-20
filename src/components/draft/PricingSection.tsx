import React from "react";
import "./draftSections.css";

interface MenuItem {
  name: string;
  price: string;
  description: string;
}

interface MenuGroup {
  title: string;
  items: MenuItem[];
}

const PRICING_GROUPS: MenuGroup[] = [
  {
    title: "Done-For-You",
    items: [
      {
        name: "Founding Agency Partner (3 seats)",
        price: "$500/mo",
        description:
          "Custom Reddit, X, and LinkedIn setup with daily Slack buyer alerts.",
      },
      {
        name: "Standard DFY Pipeline",
        price: "1,000/mo",
        description:
          "Full-volume intent scoring, custom disqualifiers, and peer openers.",
      },
      {
        name: "Enriched Email & Smartlead Add-on",
        price: "250/mo",
        description:
          "Verified work emails synced directly into your Smartlead campaigns.",
      },
    ],
  },
  {
    title: "Self-Serve (Phase 2)",
    items: [
      {
        name: "Curated Niche Pack Waitlist",
        price: "$120/mo",
        description:
          "Self-serve buyer feed for one agency niche across all three channels.",
      },
    ],
  },
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="orbent-grid-section"
      style={{ paddingTop: "72px", paddingBottom: "72px" }}
      aria-labelledby="pricing-heading"
    >
      <div className="orbent-grid-left">
        <h2
          id="pricing-heading"
          data-reveal=""
          style={{
            fontSize: "27px",
            fontWeight: 400,
            lineHeight: 1.2,
            letterSpacing: "-0.01em",
            color: "var(--ink, #181715)",
            margin: 0,
          }}
        >
          Founding pricing
        </h2>
      </div>

      <div className="orbent-grid-right">
        <div className="orbent-pricing-columns">
          {PRICING_GROUPS.map((group) => (
            <div key={group.title} data-reveal="">
              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: 500,
                  lineHeight: 1.25,
                  color: "var(--ink, #181715)",
                  margin: "0 0 24px 0",
                }}
              >
                {group.title}
              </h3>

              <div>
                {group.items.map((item) => (
                  <div key={item.name} className="orbent-pricing-row">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        gap: "16px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "20px",
                          fontWeight: 400,
                          lineHeight: 1.35,
                          color: "var(--ink, #181715)",
                        }}
                      >
                        {item.name}
                      </span>
                      <span
                        style={{
                          fontSize: "20px",
                          fontWeight: 400,
                          lineHeight: 1.35,
                          color: "var(--ink, #181715)",
                          fontVariantNumeric: "tabular-nums",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {item.price}
                      </span>
                    </div>
                    <p
                      style={{
                        margin: "4px 0 0 0",
                        fontSize: "16px",
                        lineHeight: 1.45,
                        color: "var(--ink, #181715)",
                        maxWidth: "36ch",
                      }}
                    >
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
