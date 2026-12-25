import * as React from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const FONT_STYLE = {
  fontFamily: '"Bricolage Grotesque", system-ui, sans-serif',
} as const;

const LEADS = [
  {
    id: "reddit",
    platform: "Reddit",
    badge: "r/SaaS · 98 intent",
    handle: "r/SaaS",
    time: "8m ago",
    score: 98,
    quote:
      "Looking for an automated B2B customer acquisition tool on Reddit with custom intent scoring.",
    target: "Founder / B2B SaaS",
    draft:
      "Hey! Saw your note on r/SaaS looking for automated B2B intent tracking. We built an engine that scores real buying signals across Reddit, X, and LinkedIn within minutes — happy to share a quick 2-minute teardown.",
  },
  {
    id: "x",
    platform: "X",
    badge: "@growth_lead · 95 intent",
    handle: "@growth_lead",
    time: "14m ago",
    score: 95,
    quote:
      "Who makes the best intent monitoring tool for B2B? Need to spot active buyers before competitors.",
    target: "14.2k followers",
    draft:
      "Hey @growth_lead — keyword alerts flood you with spam, whereas scoring commercial intent catches active buyers within minutes of posting. Open to our agency benchmark breakdown?",
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    badge: "VP Growth · 92 intent",
    handle: "VP of Growth",
    time: "27m ago",
    score: 92,
    quote:
      "Cold email reply rates dropped below 1%. Looking for warm social-listening workflows for outbound.",
    target: "Series A SaaS",
    draft:
      "Reply rates on cold blasts are cratering — intercepting prospects the moment they ask for vendor alternatives converts far cleaner. Happy to pull 5 live matches for your ICP.",
  },
];

const STAGES = [
  {
    id: "listen",
    name: "Listen",
    clause1: "Listen to live",
    clause2: "buyer threads",
    title: "Omnichannel stream · 24/7",
    rows: [
      { left: "r/SaaS · 8m ago", right: "98 intent" },
      { left: "X · @growth_lead · 14m ago", right: "95 intent" },
      { left: "LinkedIn · VP Growth · 27m ago", right: "92 intent" },
    ],
  },
  {
    id: "score",
    name: "Score",
    clause1: "Score switching",
    clause2: "urgency first",
    title: "Commercial intent classifier",
    rows: [
      { left: "Vendor switch question", right: "98 / 100" },
      { left: "Pricing frustration", right: "91 / 100" },
      { left: "Self-promo chatter", right: "Excluded" },
    ],
  },
  {
    id: "filter",
    name: "Filter",
    clause1: "Filter out spam",
    clause2: "before alerting",
    title: "Noise gate · 94% pruned",
    rows: [
      { left: "Posts scanned (24h)", right: "4,820" },
      { left: "Bots & memes dropped", right: "-4,781" },
      { left: "Qualified buyers ready", right: "39" },
    ],
  },
  {
    id: "reply",
    name: "Reply",
    clause1: "Reply while",
    clause2: "it is warm",
    title: "Slack & Discord alert",
    rows: [
      { left: "Channel", right: "#sales-signals" },
      { left: "Alert latency", right: "42 seconds" },
      { left: "Drafted pitch", right: "Ready to send" },
    ],
  },
];

const FAQS = [
  {
    q: "How is Orbent different from keyword alerts?",
    a: "Keyword alerts flood you with self-promotion and unrelated posts. Orbent scores whether the author is genuinely frustrated with an incumbent or asking for vendor alternatives before pinging you.",
  },
  {
    q: "Does Orbent auto-post replies?",
    a: "Never. Auto-reply bots get domains and Reddit accounts banned. Orbent surfaces the live thread and drafts a concise reply you review and send yourself.",
  },
  {
    q: "Which platforms are monitored?",
    a: "Reddit, X, LinkedIn, and Hacker News. Filter by subreddit, recency, and minimum intent score so your feed stays focused.",
  },
  {
    q: "How fast do alerts arrive?",
    a: "High-intent competitor complaints and buying questions trigger Slack, Discord, or email alerts within 60 seconds.",
  },
];

export default function OrbentDraft() {
  const prefersReducedMotion = useReducedMotion();
  const [activeLeadIdx, setActiveLeadIdx] = React.useState(0);
  const [stageIdx, setStageIdx] = React.useState(0);
  const [email, setEmail] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [statusMsg, setStatusMsg] = React.useState<string | null>(null);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const activeLead = LEADS[activeLeadIdx] ?? LEADS[0];
  const activeStage = STAGES[stageIdx] ?? STAGES[0];

  const handleWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || submitting) return;
    setSubmitting(true);
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      const res = await fetch("https://www.sohamxyz.com/api/orbent-waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), source: "orbent-draft" }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error || "Could not join waitlist.");
      }
      setStatusMsg("You are on the early-access list.");
      setEmail("");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Network error. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 as const },
          transition: { duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <div
      style={FONT_STYLE}
      className="min-h-[100svh] bg-[#FAF6F3] text-[#2C0703] antialiased selection:bg-[#890620] selection:text-[#FAF6F3]"
    >
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      {/* Quiet top bar */}
      <header className="w-full bg-[#FAF6F3]">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-6 py-7 md:px-10">
          <Link
            to="/draft"
            className="text-[20px] font-semibold tracking-[-0.03em] text-[#2C0703]"
          >
            Orbent
          </Link>

          <nav
            aria-label="Primary"
            className="flex items-center gap-6 text-[16px] text-[#2C0703] md:gap-8"
          >
            <a href="#workflow" className="hidden hover:text-[#890620] sm:inline">
              Workflow
            </a>
            <a href="#proof" className="hidden hover:text-[#890620] sm:inline">
              Signals
            </a>
            <a href="#pricing" className="hidden hover:text-[#890620] md:inline">
              Pricing
            </a>
            <a
              href="#waitlist"
              className="whitespace-nowrap rounded-[6px] bg-[#890620] px-4 py-2 text-[14px] font-medium text-[#FAF6F3] transition-transform duration-150 hover:-translate-y-0.5"
            >
              Join waitlist
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO — Sentence as layout + live inline signal selector */}
        <section className="mx-auto max-w-[1360px] px-6 pt-12 pb-16 md:px-10 md:pt-20 md:pb-24">
          <motion.h1
            initial={false}
            animate={prefersReducedMotion ? undefined : { y: [12, 0] }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: "clamp(38px, 6.2vw, 84px)",
              lineHeight: 0.94,
              letterSpacing: "-0.04em",
            }}
            className="max-w-[18ch] font-semibold text-[#2C0703]"
          >
            Spot{" "}
            <button
              type="button"
              onClick={() => setActiveLeadIdx((i) => (i + 1) % LEADS.length)}
              className="inline-flex items-center rounded-[10px] bg-[#890620] px-4 py-1 align-baseline text-[0.42em] font-medium tracking-normal text-[#FAF6F3] transition-transform duration-150 hover:-translate-y-0.5"
              title="Click to cycle live signal"
            >
              {activeLead.badge}
            </button>{" "}
            buyers first.
          </motion.h1>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="max-w-[42ch] text-[20px] leading-[1.45] text-[#2C0703]">
                Orbent monitors Reddit, X, and LinkedIn 24/7 to surface prospects
                actively asking for alternatives, scored by commercial intent.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#waitlist"
                  className="inline-flex items-center justify-center rounded-[6px] bg-[#890620] px-6 py-3.5 text-[16px] font-medium text-[#FAF6F3] transition-transform duration-150 hover:-translate-y-0.5"
                >
                  Request early access
                </a>
                <a
                  href="#workflow"
                  className="inline-flex items-center justify-center rounded-[6px] bg-[#EFE6DF] px-6 py-3.5 text-[16px] font-medium text-[#2C0703] transition-colors hover:bg-[#E5D8CE]"
                >
                  See how it works
                </a>
              </div>
            </div>

            {/* Live interactive signal inspector (data-ui) */}
            <div className="lg:col-span-7">
              <div
                data-ui="orbent-signal-inspector"
                className="rounded-[12px] bg-[#2C0703] p-6 text-[#FAF6F3] md:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#4A1711] pb-4">
                  <span className="text-[14px] font-medium text-[#FAF6F3]">
                    Live buyer-intent feed
                  </span>
                  <div className="flex gap-2">
                    {LEADS.map((lead, idx) => {
                      const active = idx === activeLeadIdx;
                      return (
                        <button
                          key={lead.id}
                          type="button"
                          onClick={() => setActiveLeadIdx(idx)}
                          className={`rounded-[6px] px-3 py-1.5 text-[14px] transition-colors ${
                            active
                              ? "bg-[#890620] font-medium text-[#FAF6F3]"
                              : "bg-[#3D100B] text-[#E6D6CE] hover:text-[#FAF6F3]"
                          }`}
                        >
                          {lead.platform}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLead.id}
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="mt-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[14px] text-[#E6D6CE]">
                      <span>
                        {activeLead.handle} · {activeLead.time} · {activeLead.target}
                      </span>
                      <span className="rounded-[4px] bg-[#890620] px-2.5 py-0.5 font-medium tabular-nums text-[#FAF6F3]">
                        {activeLead.score} / 100
                      </span>
                    </div>

                    <p className="text-[20px] font-medium leading-[1.35] text-[#FAF6F3]">
                      “{activeLead.quote}”
                    </p>

                    <div className="rounded-[8px] bg-[#3D100B] p-4">
                      <div className="text-[14px] font-medium text-[#F4B8C2]">
                        Suggested reply
                      </div>
                      <p className="mt-1.5 text-[16px] leading-[1.45] text-[#FAF6F3]">
                        {activeLead.draft}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1 — WORKFLOW: 50/50 split slider */}
        <section id="workflow" className="mt-16 md:mt-24">
          <div className="grid lg:grid-cols-2">
            <div className="flex flex-col justify-between bg-[#2C0703] px-6 py-12 text-[#FAF6F3] md:px-12 md:py-16">
              <h2
                style={{
                  fontSize: "clamp(34px, 4.4vw, 60px)",
                  lineHeight: 0.96,
                  letterSpacing: "-0.03em",
                }}
                className="font-semibold"
              >
                {activeStage.clause1}
                <br />
                {activeStage.clause2}
              </h2>

              <p className="mt-8 max-w-[38ch] text-[16px] leading-[1.5] text-[#E6D6CE]">
                Move through the four stages to see how Orbent separates active
                buyers from noise.
              </p>
            </div>

            <div className="flex items-center justify-center bg-[#EFE6DF] px-6 py-12 md:px-12 md:py-16">
              <div
                data-ui="orbent-stage-card"
                className="w-full max-w-[440px] rounded-[10px] bg-[#FAF6F3] p-6 text-[#2C0703]"
              >
                <div className="text-[16px] font-semibold">
                  {activeStage.title}
                </div>
                <div className="mt-4 space-y-2.5">
                  {activeStage.rows.map((row) => (
                    <div
                      key={row.left}
                      className="flex items-center justify-between gap-3 rounded-[6px] bg-[#EFE6DF] px-4 py-3 text-[14px]"
                    >
                      <span className="font-medium text-[#2C0703]">{row.left}</span>
                      <span className="font-semibold tabular-nums text-[#890620]">
                        {row.right}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#2C0703] px-6 py-7 text-[#FAF6F3] md:px-12">
            <input
              type="range"
              min={0}
              max={3}
              step={1}
              aria-label="Workflow stage"
              value={stageIdx}
              onChange={(e) => setStageIdx(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none bg-[#4A1711] accent-[#890620]"
            />
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {STAGES.map((stage, idx) => (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setStageIdx(idx)}
                  className={`text-left text-[16px] transition-colors ${
                    idx === stageIdx
                      ? "font-semibold text-[#FAF6F3]"
                      : "text-[#E6D6CE]/70 hover:text-[#FAF6F3]"
                  }`}
                >
                  {stage.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2 — SIGNALS PROOF: Statement left, proof right */}
        <section
          id="proof"
          className="mx-auto mt-28 max-w-[1360px] px-6 md:mt-36 md:px-10"
        >
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <motion.div {...reveal(0)} className="lg:col-span-5">
              <h2
                style={{
                  fontSize: "clamp(32px, 3.6vw, 48px)",
                  lineHeight: 1.0,
                  letterSpacing: "-0.03em",
                }}
                className="font-semibold text-[#2C0703]"
              >
                Built for warm
                <br />
                replies, not blasts
              </h2>
              <p className="mt-5 max-w-[40ch] text-[16px] leading-[1.55] text-[#2C0703]">
                Generic cold email burns domains. Showing up in the exact
                thread where a buyer asks for an alternative gets replies in
                minutes.
              </p>
            </motion.div>

            <motion.div
              {...reveal(0.06)}
              className="space-y-4 lg:col-span-7"
            >
              <motion.div
                {...reveal(0.08)}
                data-ui="orbent-competitor-proof"
                className="flex min-h-[210px] flex-col justify-between rounded-[10px] bg-[#EFE6DF] p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="text-[20px] font-semibold text-[#2C0703]">
                    Competitor-complaint interception
                  </div>
                  <span className="rounded-full bg-[#890620] px-2.5 py-1 text-[12px] font-medium text-[#FAF6F3]">
                    96 intent
                  </span>
                </div>
                <p className="mt-2 max-w-[54ch] text-[16px] leading-[1.5] text-[#2C0703]">
                  Track mentions of incumbent vendors alongside pricing, churn,
                  and migration phrases across Reddit and X.
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[8px] bg-[#FAF6F3] px-4 py-3 text-[14px] text-[#2C0703]">
                  <span className="font-medium">
                    r/salesops · &ldquo;Anyone leaving Apollo for cleaner data?&rdquo;
                  </span>
                  <span className="text-[13px] font-semibold text-[#890620]">
                    Matched 2m ago
                  </span>
                </div>
              </motion.div>

              <motion.div
                {...reveal(0.14)}
                data-ui="orbent-noise-proof"
                className="flex min-h-[210px] flex-col justify-between rounded-[10px] bg-[#EFE6DF] p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="text-[20px] font-semibold text-[#2C0703]">
                    94% noise filtered automatically
                  </div>
                  <span className="rounded-full bg-[#2C0703] px-2.5 py-1 text-[12px] font-medium text-[#FAF6F3]">
                    39 buyers ready
                  </span>
                </div>
                <p className="mt-2 max-w-[54ch] text-[16px] leading-[1.5] text-[#2C0703]">
                  Every post is scored 0–100 for active buying intent so founder
                  self-promotion and memes never hit your Slack channel.
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[8px] bg-[#FAF6F3] px-4 py-3 text-[14px] text-[#2C0703]">
                  <span className="font-medium">
                    Self-promotion &amp; promo links excluded
                  </span>
                  <span className="text-[13px] font-semibold text-[#5C3A33]">
                    681 low-intent dropped
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 3 — PRICING: One plan as a sentence */}
        <section
          id="pricing"
          className="mx-auto mt-28 max-w-[1360px] px-6 md:mt-36 md:px-10"
        >
          <motion.div
            {...reveal(0)}
            className="grid gap-10 rounded-[12px] bg-[#EFE6DF] p-8 md:p-14 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-7">
              <h2
                style={{
                  fontSize: "clamp(30px, 3.8vw, 52px)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.03em",
                }}
                className="max-w-[20ch] font-semibold text-[#2C0703]"
              >
                $49/mo for unlimited signals.
              </h2>
              <p className="mt-5 max-w-[50ch] text-[16px] leading-[1.55] text-[#2C0703]">
                Monitor up to 15 competitor keywords across Reddit, X, and
                LinkedIn with Slack alerts and tailored reply drafts. Waitlist
                founders lock in launch pricing.
              </p>
              <div className="mt-8">
                <a
                  href="#waitlist"
                  className="inline-flex items-center justify-center rounded-[6px] bg-[#890620] px-6 py-3.5 text-[16px] font-medium text-[#FAF6F3] transition-transform duration-150 hover:-translate-y-0.5"
                >
                  Lock in early access
                </a>
              </div>
            </div>

            <div
              data-ui="orbent-slack-ping"
              className="flex min-h-[210px] flex-col justify-between rounded-[10px] bg-[#FAF6F3] p-6 lg:col-span-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-semibold text-[#2C0703]">
                  #growth-signals · Slack alert
                </span>
                <span className="rounded-full bg-[#890620] px-2.5 py-1 text-[12px] font-medium text-[#FAF6F3]">
                  94 intent
                </span>
              </div>
              <p className="mt-3 text-[15px] leading-[1.45] text-[#2C0703]">
                &ldquo;Looking for an outbound tool that doesn&rsquo;t burn our
                domain—budget around $50/mo.&rdquo;
              </p>
              <div className="mt-4 flex items-center justify-between text-[13px] text-[#5C3A33]">
                <span>r/Entrepreneur · Draft ready</span>
                <span className="font-semibold text-[#890620]">
                  Open thread
                </span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SECTION 4 — FAQ: Large questions, answers beside */}
        <section className="mx-auto mt-28 max-w-[1360px] px-6 md:mt-36 md:px-10">
          <motion.h2
            {...reveal(0)}
            style={{
              fontSize: "clamp(30px, 3.4vw, 44px)",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
            className="font-semibold text-[#2C0703]"
          >
            Questions, answered
          </motion.h2>

          <div className="mt-12 space-y-10">
            {FAQS.map((item, idx) => (
              <motion.div
                key={item.q}
                {...reveal(idx * 0.05)}
                className="grid gap-4 rounded-[10px] bg-[#EFE6DF] p-6 md:grid-cols-12 md:p-8"
              >
                <div className="text-[20px] font-semibold leading-[1.25] text-[#2C0703] md:col-span-5">
                  {item.q}
                </div>
                <p className="max-w-[54ch] text-[16px] leading-[1.55] text-[#2C0703] md:col-span-7">
                  {item.a}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SECTION 5 — CTA: Inverted espresso-crimson waitlist band */}
        <section
          id="waitlist"
          className="mt-28 bg-[#2C0703] py-20 text-[#FAF6F3] md:mt-36 md:py-28"
        >
          <motion.div {...reveal(0)} className="mx-auto max-w-[1360px] px-6 md:px-10">
            <h2
              style={{
                fontSize: "clamp(32px, 4.2vw, 56px)",
                lineHeight: 1.02,
                letterSpacing: "-0.03em",
              }}
              className="max-w-[18ch] font-semibold text-[#FAF6F3]"
            >
              Get your first live buyer signals this week.
            </h2>

            <form
              onSubmit={handleWaitlist}
              className="mt-8 flex max-w-[560px] flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                aria-label="Work email"
                className="h-12 flex-1 rounded-[6px] bg-[#3D100B] px-4 text-[16px] text-[#FAF6F3] placeholder:text-[#E6D6CE]/70 focus:outline-none focus:ring-2 focus:ring-[#FAF6F3]"
              />
              <button
                type="submit"
                disabled={submitting}
                className="h-12 shrink-0 rounded-[6px] bg-[#890620] px-6 text-[16px] font-medium text-[#FAF6F3] transition-transform duration-150 hover:-translate-y-0.5 disabled:opacity-50"
              >
                {submitting ? "Sending..." : "Join waitlist"}
              </button>
            </form>

            {statusMsg ? (
              <p className="mt-4 text-[16px] font-medium text-[#FAF6F3]">
                {statusMsg}
              </p>
            ) : errorMsg ? (
              <p className="mt-4 text-[16px] text-[#F4B8C2]">{errorMsg}</p>
            ) : (
              <p className="mt-4 text-[14px] text-[#E6D6CE]">
                Early-access spots open weekly. Zero spam.
              </p>
            )}
          </motion.div>
        </section>
      </main>

      {/* Quiet single-line footer */}
      <footer className="bg-[#FAF6F3] py-10 text-[14px] text-[#2C0703]">
        <div className="mx-auto grid max-w-[1360px] gap-4 px-6 md:grid-cols-[1fr_auto_1fr] md:items-center md:px-10">
          <div>Orbent · B2B buyer-intent signals</div>
          <div className="flex items-center gap-6">
            <a href="#workflow" className="hover:text-[#890620]">
              Workflow
            </a>
            <a href="#proof" className="hover:text-[#890620]">
              Signals
            </a>
            <a href="#pricing" className="hover:text-[#890620]">
              Pricing
            </a>
          </div>
          <div className="flex items-center gap-6 md:justify-end">
            <span>2026</span>
            <Link to="/privacy" className="hover:text-[#890620]">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-[#890620]">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
