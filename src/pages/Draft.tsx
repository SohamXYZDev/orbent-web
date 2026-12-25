import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useInView,
} from "framer-motion";
import {
  Bell,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Flame,
  Globe,
  MessageSquare,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

const BUBBLY_SPRING = {
  type: "spring",
  stiffness: 130,
  damping: 15,
  mass: 0.8,
} as const;

const TACTILE_SPRING = {
  type: "spring",
  stiffness: 360,
  damping: 22,
} as const;

interface DemoLead {
  id: string;
  platform: "Reddit" | "X" | "LinkedIn";
  source: string;
  timeAgo: string;
  intent: number;
  quote: string;
  context: string;
  draftReply: string;
}

const DEMO_LEADS: DemoLead[] = [
  {
    id: "reddit-lead",
    platform: "Reddit",
    source: "r/Entrepreneur",
    timeAgo: "6m ago",
    intent: 98,
    quote:
      "Looking for an automated B2B customer acquisition tool that finds active buyers without cold email spam.",
    context: "Founder · B2B SaaS · Budget ready",
    draftReply:
      "Saw your note on finding active buyers without cold blasts. We built Orbent to monitor live buying discussions across Reddit, X, and LinkedIn and score commercial intent before surfacing a warm entry angle. Happy to share a 2-minute walkthrough.",
  },
  {
    id: "x-lead",
    platform: "X",
    source: "@growth_lead",
    timeAgo: "12m ago",
    intent: 95,
    quote:
      "Who makes the best intent monitoring tool for B2B? Need to spot prospects comparing tools before competitors.",
    context: "Head of Growth · 14.2k followers",
    draftReply:
      "Most keyword alerts flood you with 90% noise. Orbent scores commercial intent and competitor-switch signals in real time across Reddit, X, and LinkedIn so your team replies while the thread is still warm.",
  },
  {
    id: "linkedin-lead",
    platform: "LinkedIn",
    source: "VP of Growth",
    timeAgo: "19m ago",
    intent: 93,
    quote:
      "Evaluating social listening platforms to capture in-market enterprise buyer discussions every week.",
    context: "Series B FinTech · Active evaluation",
    draftReply:
      "If you want in-market buyer threads rather than passive brand sentiment charts, Orbent filters specifically for purchase urgency and vendor evaluations with ready-to-send peer replies.",
  },
];

const CAPABILITIES = [
  {
    id: "omnichannel",
    title: "Omnichannel Social Signals",
    summary:
      "Tracks Reddit, X, and LinkedIn 24/7 for posts where founders ask for recommendations, complain about legacy tools, or look for outside help.",
    metricLabel: "Sources scanned continuously",
    metricValue: "Reddit · X · LinkedIn",
    bars: [
      { label: "Vendor switch & alternative requests", pct: 96 },
      { label: "Active budget & timeline mentions", pct: 91 },
      { label: "Agency & tool recommendation threads", pct: 88 },
    ],
    sampleTitle: "Live match · Competitor frustration",
    sampleBody:
      "\"Our current outbound tool burns domains and gets zero replies—what are teams switching to this quarter?\"",
  },
  {
    id: "intent",
    title: "Semantic Commercial Intent",
    summary:
      "Filters out job seekers, memes, and self-promotion automatically. Only conversations with real buying urgency reach your team.",
    metricLabel: "Low-intent noise removed",
    metricValue: "94% filtered",
    bars: [
      { label: "Commercial purchase urgency", pct: 98 },
      { label: "Decision-maker role match", pct: 92 },
      { label: "Spam & promo exclusion", pct: 99 },
    ],
    sampleTitle: "Intent filter · 681 posts dropped",
    sampleBody:
      "Self-promotion, student questions, and generic advice threads are scored down so only high-intent buyers surface.",
  },
  {
    id: "outreach",
    title: "Engineered Warm Outreach",
    summary:
      "Generates a concise, peer-level entry angle grounded in the exact thread you are replying to—never a robotic cold template.",
    metricLabel: "Alert-to-reply speed",
    metricValue: "Under 60s",
    bars: [
      { label: "Thread-specific context match", pct: 95 },
      { label: "Non-promotional peer tone", pct: 97 },
      { label: "Human-approved send control", pct: 100 },
    ],
    sampleTitle: "Warm reply draft · Ready to review",
    sampleBody:
      "\"Saw you're comparing alternatives after domain deliverability issues. Here is how teams catch buyers directly in-thread...\"",
  },
];

const WORKFLOW_STAGES = [
  {
    tag: "Listen",
    title: "Monitor live buyer threads",
    desc: "Orbent watches niche subreddits, founder conversations on X, and executive posts on LinkedIn the moment they go live.",
  },
  {
    tag: "Score",
    title: "Separate buyers from chatter",
    desc: "Every post is scored 0–100 for purchase urgency, budget signals, and role fit so noisy keyword alerts never distract you.",
  },
  {
    tag: "Reply",
    title: "Enter with a warm peer angle",
    desc: "Receive instant Slack or email alerts with a tailored reply draft you review and send yourself in seconds.",
  },
];

const FAQS = [
  {
    q: "How is Orbent different from keyword alerts?",
    a: "Keyword alerts flood your inbox with self-promotion, memes, and unrelated chatter. Orbent evaluates commercial intent first so only real buyers asking for solutions or alternatives trigger an alert.",
  },
  {
    q: "Does Orbent auto-post replies from my account?",
    a: "Never. Auto-reply bots get accounts banned and hurt your brand. Orbent delivers the live thread and a context-aware draft directly to you so a human stays in control.",
  },
  {
    q: "Which platforms and channels are supported?",
    a: "Orbent monitors Reddit, X, LinkedIn, and Hacker News, and sends instant notifications to Slack, Discord, or email.",
  },
  {
    q: "Who is Orbent built for?",
    a: "B2B SaaS founders, lean growth teams, and agencies selling high-LTV services who want warm inbound-style conversations instead of cold email blasts.",
  },
];

function AmbientOrb({ variant }: { variant: "hero" | "roi" }) {
  const isHero = variant === "hero";
  return (
    <motion.div
      aria-hidden="true"
      animate={
        isHero
          ? { scale: [1, 1.08, 1], x: [0, -14, 0], y: [0, 12, 0] }
          : { scale: [1, 1.07, 1], x: [0, 12, 0], y: [0, -10, 0] }
      }
      transition={{
        duration: isHero ? 8 : 9,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        background:
          "radial-gradient(circle, rgba(137, 6, 32, 0.16) 0%, rgba(182, 70, 95, 0.08) 38%, rgba(218, 159, 147, 0.03) 62%, transparent 76%)",
      }}
      className={
        isHero
          ? "pointer-events-none absolute -top-12 right-0 h-[460px] w-[520px] rounded-full will-change-transform"
          : "pointer-events-none absolute -bottom-16 -left-16 h-[440px] w-[480px] rounded-full will-change-transform"
      }
    />
  );
}

function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const start = prevRef.current;
    const end = value;
    if (start === end) return;
    const duration = 320;
    let raf = 0;
    const t0 = performance.now();

    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(start + (end - start) * eased));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        prevRef.current = end;
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <span className="tabular-nums">
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

function AnimatedIntentScore({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [num, setNum] = useState(target);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const startVal = Math.max(60, target - 28);
    const t0 = performance.now();
    const duration = 550;

    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setNum(Math.round(startVal + (target - startVal) * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {num}/100
    </span>
  );
}

export default function Draft() {
  const [selectedLeadId, setSelectedLeadId] = useState(DEMO_LEADS[0].id);
  const [showDraft, setShowDraft] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [dealValue, setDealValue] = useState(4500);
  const [clientsPerMonth, setClientsPerMonth] = useState(3);

  const [activeCapId, setActiveCapId] = useState(CAPABILITIES[0].id);
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  const [email, setEmail] = useState("");
  const [bottomEmail, setBottomEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [queueNumber, setQueueNumber] = useState<number>(142);
  const [errorMessage, setErrorMessage] = useState("");

  const activeLead =
    DEMO_LEADS.find((l) => l.id === selectedLeadId) || DEMO_LEADS[0];
  const activeCap =
    CAPABILITIES.find((c) => c.id === activeCapId) || CAPABILITIES[0];

  const monthlyPipeline = dealValue * clientsPerMonth;
  const annualPipeline = monthlyPipeline * 12;
  const roiMultiple = Math.max(1, Math.round(monthlyPipeline / 49));

  const handleCopyDraft = (id: string, text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const submitWaitlist = async (rawEmail: string, e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = rawEmail.trim();
    if (!trimmed) return;
    setIsSubmitting(true);
    setErrorMessage("");
    try {
      const res = await fetch("https://www.sohamxyz.com/api/orbent-waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, source: "orbent-draft-v2" }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Could not reserve your spot.");
      }
      setQueueNumber(typeof data.queueNumber === "number" ? data.queueNumber : 142);
      setEmail(trimmed);
      setSubmitted(true);
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please retry."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{
          fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
        }}
        className="min-h-screen overflow-x-hidden bg-[#FAF6F3] text-[#2C0703] antialiased"
      >
        {/* HEADER */}
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={BUBBLY_SPRING}
          className="relative z-20 mx-auto flex max-w-[1280px] items-center justify-between px-6 py-6 md:px-10"
        >
          <a
            href="/draft"
            className="flex items-center gap-2.5 text-[20px] font-bold tracking-[-0.03em] text-[#2C0703]"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#890620] text-[14px] font-bold text-[#FAF6F3]">
              O
            </span>
            <span>Orbent</span>
          </a>

          <nav className="hidden items-center gap-8 text-[14px] font-medium text-[#6E6360] md:flex">
            <a href="#roi" className="transition-colors hover:text-[#2C0703]">
              ROI Calculator
            </a>
            <a href="#signals" className="transition-colors hover:text-[#2C0703]">
              Signals
            </a>
            <a
              href="#how-it-works"
              className="transition-colors hover:text-[#2C0703]"
            >
              Workflow
            </a>
            <a href="#pricing" className="transition-colors hover:text-[#2C0703]">
              Pricing
            </a>
          </nav>

          <motion.a
            href="#waitlist"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={TACTILE_SPRING}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#890620] px-5 py-2.5 text-[14px] font-semibold text-[#FAF6F3]"
          >
            Join Waitlist
          </motion.a>
        </motion.header>

        <main>
          {/* HERO */}
          <section className="relative mx-auto max-w-[1280px] px-6 pb-16 pt-4 md:px-10 md:pb-24 md:pt-8">
            <AmbientOrb variant="hero" />

            <div className="relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Left Hero Copy + Waitlist */}
              <div className="lg:col-span-6">
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={BUBBLY_SPRING}
                  style={{
                    fontSize: "clamp(36px, 4vw, 56px)",
                    lineHeight: 1.05,
                    letterSpacing: "-0.035em",
                  }}
                  className="max-w-[16ch] font-extrabold text-[#2C0703]"
                >
                  Turn social conversations into{" "}
                  <span className="text-[#890620]">high-intent customers.</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...BUBBLY_SPRING, delay: 0.08 }}
                  className="mt-5 max-w-[48ch] text-[16px] leading-[1.6] text-[#6E6360]"
                >
                  AI-powered social listening that monitors Reddit, X, and
                  LinkedIn 24/7 to surface active buyers with real purchase
                  intent—and drafts the warm reply for you.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...BUBBLY_SPRING, delay: 0.16 }}
                  className="mt-8 max-w-[480px]"
                >
                  <AnimatePresence mode="wait">
                    {!submitted ? (
                      <motion.form
                        key="hero-form"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={BUBBLY_SPRING}
                        onSubmit={(e) => submitWaitlist(email, e)}
                      >
                        <div className="flex items-center rounded-full bg-white p-1.5 pl-4 focus-within:ring-2 focus-within:ring-[#890620]/20">
                          <Globe className="mr-2.5 h-4 w-4 shrink-0 text-[#890620]" />
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your work email..."
                            className="min-w-0 flex-1 bg-transparent pr-2 text-[14px] font-medium text-[#2C0703] outline-none placeholder:text-[#6E6360]"
                          />
                          <motion.button
                            type="submit"
                            disabled={isSubmitting}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.96 }}
                            transition={TACTILE_SPRING}
                            className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#890620] px-5 py-2.5 text-[14px] font-semibold text-[#FAF6F3] disabled:opacity-75"
                          >
                            {isSubmitting ? "Reserving..." : "Join Waitlist"}
                          </motion.button>
                        </div>
                        {errorMessage && (
                          <p className="mt-2 pl-3 text-[14px] font-medium text-[#890620]">
                            {errorMessage}
                          </p>
                        )}
                      </motion.form>
                    ) : (
                      <motion.div
                        key="hero-success"
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={BUBBLY_SPRING}
                        className="rounded-[20px] bg-white p-5"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2 text-[16px] font-bold text-[#2C0703]">
                            <CheckCircle2 className="h-5 w-5 text-[#890620]" />
                            <span>You&rsquo;re on the waitlist</span>
                          </div>
                          <span className="rounded-full bg-[#890620]/10 px-3 py-1 text-[14px] font-bold text-[#890620]">
                            #{queueNumber} in queue
                          </span>
                        </div>
                        <p className="mt-2 text-[14px] text-[#6E6360]">
                          We reserved early access for <strong>{email}</strong>.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-4 flex flex-wrap items-center gap-5 text-[14px] text-[#6E6360]">
                    <span>24/7 Omnichannel Monitoring</span>
                    <span>Zero Auto-Spam</span>
                    <span>Slack &amp; Email Alerts</span>
                  </div>
                </motion.div>
              </div>

              {/* Right Interactive Buyer Signal Card */}
              <motion.div
                initial={{ opacity: 0, y: 26, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ ...BUBBLY_SPRING, delay: 0.14 }}
                data-ui="orbent-live-feed"
                className="min-h-[340px] rounded-[20px] bg-white p-6 md:p-7 lg:col-span-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-[#890620]" />
                    <span className="text-[14px] font-semibold text-[#2C0703]">
                      Live Buyer-Intent Stream
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 rounded-full bg-[#FAF6F3] p-1">
                    {DEMO_LEADS.map((lead) => {
                      const active = lead.id === activeLead.id;
                      return (
                        <button
                          key={lead.id}
                          type="button"
                          onClick={() => setSelectedLeadId(lead.id)}
                          className={`cursor-pointer rounded-full px-3 py-1.5 text-[14px] font-semibold transition-colors ${
                            active
                              ? "bg-[#890620] text-[#FAF6F3]"
                              : "text-[#6E6360] hover:text-[#2C0703]"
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
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={TACTILE_SPRING}
                    className="mt-5 rounded-[16px] bg-[#FAF6F3] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-[16px] font-bold text-[#2C0703]">
                          {activeLead.source}
                        </span>
                        <span className="ml-2 text-[14px] text-[#6E6360]">
                          · {activeLead.timeAgo}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#890620] px-3 py-1 text-[14px] font-bold text-[#FAF6F3]">
                        <Flame className="h-3.5 w-3.5" />
                        <AnimatedIntentScore target={activeLead.intent} />
                      </span>
                    </div>

                    <p className="mt-3 text-[16px] font-medium leading-[1.55] text-[#2C0703]">
                      &ldquo;{activeLead.quote}&rdquo;
                    </p>
                    <p className="mt-2 text-[14px] text-[#6E6360]">
                      {activeLead.context}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setShowDraft((v) => !v)}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-[14px] font-semibold text-[#890620]"
                      >
                        <Sparkles className="h-4 w-4" />
                        <span>
                          {showDraft ? "Hide tailored reply" : "View tailored reply"}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleCopyDraft(activeLead.id, activeLead.draftReply)
                        }
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[14px] font-semibold text-[#2C0703]"
                      >
                        {copiedId === activeLead.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#890620]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#6E6360]" />
                            <span>Copy draft</span>
                          </>
                        )}
                      </button>
                    </div>

                    <AnimatePresence>
                      {showDraft && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={BUBBLY_SPRING}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 rounded-[12px] bg-white p-4 text-[14px] leading-[1.55] text-[#2C0703]">
                            {activeLead.draftReply}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>
          </section>

          {/* SECTION 1: INTERACTIVE ROI SIMULATOR */}
          <section
            id="roi"
            className="relative mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24"
          >
            <AmbientOrb variant="roi" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={BUBBLY_SPRING}
              className="relative z-10 max-w-[54ch]"
            >
              <h2
                style={{
                  fontSize: "clamp(28px, 3.2vw, 36px)",
                  lineHeight: 1.12,
                  letterSpacing: "-0.03em",
                }}
                className="font-extrabold text-[#2C0703]"
              >
                Calculate your warm-pipeline upside
              </h2>
              <p className="mt-3 text-[16px] leading-[1.6] text-[#6E6360]">
                Adjust deal size and monthly client targets to model what
                catching active buyers before competitors adds to your pipeline.
              </p>
            </motion.div>

            <div className="relative z-10 mt-10 grid items-stretch gap-8 lg:grid-cols-12">
              {/* Left Sticky-style Output Card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={BUBBLY_SPRING}
                data-ui="orbent-roi-output"
                className="flex min-h-[260px] flex-col justify-between rounded-[20px] bg-white p-7 md:p-9 lg:col-span-6"
              >
                <div>
                  <span className="text-[14px] font-semibold text-[#6E6360]">
                    Projected Monthly Pipeline
                  </span>
                  <div
                    style={{
                      fontSize: "clamp(36px, 4vw, 56px)",
                      lineHeight: 1.05,
                      letterSpacing: "-0.035em",
                    }}
                    className="mt-2 font-extrabold text-[#890620]"
                  >
                    <AnimatedCounter value={monthlyPipeline} prefix="$" />
                  </div>
                  <p className="mt-2 text-[16px] text-[#6E6360]">
                    <AnimatedCounter value={annualPipeline} prefix="$" />{" "}
                    annualized from {clientsPerMonth} warm-thread wins/mo
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4 rounded-[16px] bg-[#FAF6F3] p-5">
                  <div>
                    <div className="text-[14px] text-[#6E6360]">
                      Return on $49/mo plan
                    </div>
                    <div className="mt-1 text-[20px] font-extrabold text-[#2C0703]">
                      <AnimatedCounter value={roiMultiple} suffix="x ROI" />
                    </div>
                  </div>
                  <div>
                    <div className="text-[14px] text-[#6E6360]">
                      Cold domains burned
                    </div>
                    <div className="mt-1 text-[20px] font-extrabold text-[#2C0703]">
                      0 domains
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right Live Controls */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ ...BUBBLY_SPRING, delay: 0.08 }}
                className="flex flex-col justify-between rounded-[20px] bg-white p-7 md:p-9 lg:col-span-6"
              >
                <div className="space-y-8">
                  <div>
                    <div className="flex items-center justify-between text-[16px] font-bold text-[#2C0703]">
                      <label htmlFor="deal-slider">Average Deal Value</label>
                      <span className="text-[#890620] tabular-nums">
                        ${dealValue.toLocaleString()}
                      </span>
                    </div>
                    <input
                      id="deal-slider"
                      type="range"
                      min={1000}
                      max={15000}
                      step={500}
                      value={dealValue}
                      onChange={(e) => setDealValue(Number(e.target.value))}
                      className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#EFE6DF] accent-[#890620]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[16px] font-bold text-[#2C0703]">
                      <label htmlFor="clients-slider">
                        New Clients / Month
                      </label>
                      <span className="text-[#890620] tabular-nums">
                        {clientsPerMonth} clients
                      </span>
                    </div>
                    <input
                      id="clients-slider"
                      type="range"
                      min={1}
                      max={15}
                      step={1}
                      value={clientsPerMonth}
                      onChange={(e) =>
                        setClientsPerMonth(Number(e.target.value))
                      }
                      className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#EFE6DF] accent-[#890620]"
                    />
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-2.5">
                  {[
                    { label: "Solo Founder", deal: 2000, clients: 2 },
                    { label: "B2B Agency", deal: 4500, clients: 3 },
                    { label: "Growth Team", deal: 8500, clients: 5 },
                  ].map((preset) => (
                    <motion.button
                      key={preset.label}
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      transition={TACTILE_SPRING}
                      onClick={() => {
                        setDealValue(preset.deal);
                        setClientsPerMonth(preset.clients);
                      }}
                      className={`cursor-pointer rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${
                        dealValue === preset.deal &&
                        clientsPerMonth === preset.clients
                          ? "bg-[#890620] text-[#FAF6F3]"
                          : "bg-[#FAF6F3] text-[#2C0703] hover:bg-[#EFE6DF]"
                      }`}
                    >
                      {preset.label}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* SECTION 2: CAPABILITIES & LIVE SIGNAL INSPECTOR */}
          <section
            id="signals"
            className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={BUBBLY_SPRING}
              className="max-w-[54ch]"
            >
              <h2
                style={{
                  fontSize: "clamp(28px, 3.2vw, 36px)",
                  lineHeight: 1.12,
                  letterSpacing: "-0.03em",
                }}
                className="font-extrabold text-[#2C0703]"
              >
                Built for warm replies, not cold blasts
              </h2>
              <p className="mt-3 text-[16px] leading-[1.6] text-[#6E6360]">
                Select any capability below to inspect how Orbent filters noise
                and turns live discussions into qualified pipeline.
              </p>
            </motion.div>

            <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                {CAPABILITIES.map((cap, i) => {
                  const active = cap.id === activeCap.id;
                  return (
                    <motion.button
                      key={cap.id}
                      type="button"
                      initial={{ opacity: 0, x: -14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ ...BUBBLY_SPRING, delay: i * 0.06 }}
                      onClick={() => setActiveCapId(cap.id)}
                      className={`w-full cursor-pointer rounded-[20px] p-6 text-left transition-colors ${
                        active
                          ? "bg-white ring-2 ring-[#890620]/25"
                          : "bg-white/60 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[20px] font-bold text-[#2C0703]">
                          {cap.title}
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 text-[14px] font-semibold ${
                            active
                              ? "bg-[#890620] text-[#FAF6F3]"
                              : "bg-[#FAF6F3] text-[#6E6360]"
                          }`}
                        >
                          {cap.metricValue}
                        </span>
                      </div>
                      <p className="mt-2.5 text-[16px] leading-[1.55] text-[#6E6360]">
                        {cap.summary}
                      </p>
                    </motion.button>
                  );
                })}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={BUBBLY_SPRING}
                data-ui="orbent-signal-inspector"
                className="min-h-[340px] rounded-[20px] bg-white p-7 md:p-9 lg:col-span-7"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCap.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={TACTILE_SPRING}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-[14px] font-semibold text-[#6E6360]">
                        <SlidersHorizontal className="h-4 w-4 text-[#890620]" />
                        <span>{activeCap.metricLabel}</span>
                      </div>
                      <span className="rounded-full bg-[#890620]/10 px-3 py-1 text-[14px] font-bold text-[#890620]">
                        {activeCap.metricValue}
                      </span>
                    </div>

                    <div className="mt-6 space-y-5">
                      {activeCap.bars.map((bar) => (
                        <div key={bar.label}>
                          <div className="flex items-center justify-between text-[14px] font-semibold text-[#2C0703]">
                            <span>{bar.label}</span>
                            <span className="tabular-nums text-[#890620]">
                              {bar.pct}%
                            </span>
                          </div>
                          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#FAF6F3]">
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: bar.pct / 100 }}
                              transition={{ duration: 0.5, ease: "easeOut" }}
                              style={{ transformOrigin: "left" }}
                              className="h-full w-full rounded-full bg-[#890620]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-7 rounded-[16px] bg-[#FAF6F3] p-5">
                      <div className="text-[14px] font-bold text-[#890620]">
                        {activeCap.sampleTitle}
                      </div>
                      <p className="mt-2 text-[16px] leading-[1.55] text-[#2C0703]">
                        {activeCap.sampleBody}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>
          </section>

          {/* SECTION 3: HOW IT WORKS + SLACK ALERT FRAGMENT */}
          <section
            id="how-it-works"
            className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={BUBBLY_SPRING}
              className="max-w-[54ch]"
            >
              <h2
                style={{
                  fontSize: "clamp(28px, 3.2vw, 36px)",
                  lineHeight: 1.12,
                  letterSpacing: "-0.03em",
                }}
                className="font-extrabold text-[#2C0703]"
              >
                From live thread to warm reply in minutes
              </h2>
            </motion.div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {WORKFLOW_STAGES.map((stage, idx) => (
                <motion.div
                  key={stage.tag}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ ...BUBBLY_SPRING, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="rounded-[20px] bg-white p-7"
                >
                  <span className="inline-flex rounded-full bg-[#890620]/10 px-3.5 py-1 text-[14px] font-bold text-[#890620]">
                    {stage.tag}
                  </span>
                  <h3 className="mt-4 text-[20px] font-bold text-[#2C0703]">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-[16px] leading-[1.55] text-[#6E6360]">
                    {stage.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Live Slack/Discord Alert Preview */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={BUBBLY_SPRING}
              data-ui="orbent-slack-alert"
              className="mt-8 grid min-h-[210px] items-center gap-6 rounded-[20px] bg-white p-7 md:p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#890620] px-3 py-1 text-[14px] font-bold text-[#FAF6F3]">
                    <Bell className="h-3.5 w-3.5" />
                    96 Intent Alert
                  </span>
                  <span className="text-[14px] font-semibold text-[#6E6360]">
                    #growth-signals · Delivered in 42s
                  </span>
                </div>
                <p className="mt-3 text-[20px] font-bold leading-[1.4] text-[#2C0703]">
                  &ldquo;Looking for an agency or software partner to replace our
                  manual outbound setup before Q2.&rdquo;
                </p>
                <p className="mt-2 text-[16px] text-[#6E6360]">
                  Matched on purchase urgency + budget ownership · Draft reply
                  attached
                </p>
              </div>
              <div className="flex lg:col-span-4 lg:justify-end">
                <motion.a
                  href="#waitlist"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={TACTILE_SPRING}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#890620] px-6 py-3 text-[16px] font-semibold text-[#FAF6F3]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Get alerts like this</span>
                </motion.a>
              </div>
            </motion.div>
          </section>

          {/* SECTION 4: PRICING & FAQ */}
          <section
            id="pricing"
            className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24"
          >
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={BUBBLY_SPRING}
                className="rounded-[20px] bg-white p-8 md:p-10 lg:col-span-5"
              >
                <span className="inline-flex rounded-full bg-[#890620]/10 px-3.5 py-1 text-[14px] font-bold text-[#890620]">
                  Founder Early Access
                </span>
                <div
                  style={{
                    fontSize: "clamp(36px, 4vw, 56px)",
                    lineHeight: 1.05,
                    letterSpacing: "-0.035em",
                  }}
                  className="mt-4 font-extrabold text-[#2C0703]"
                >
                  $49
                  <span className="text-[20px] font-semibold text-[#6E6360]">
                    /mo
                  </span>
                </div>
                <p className="mt-4 text-[16px] leading-[1.6] text-[#6E6360]">
                  Monitor up to 15 competitor keywords across Reddit, X, and
                  LinkedIn with real-time Slack alerts and tailored reply drafts.
                </p>
                <motion.a
                  href="#waitlist"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={TACTILE_SPRING}
                  className="mt-7 inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#890620] px-6 py-3.5 text-[16px] font-semibold text-[#FAF6F3]"
                >
                  Lock in launch pricing
                </motion.a>
              </motion.div>

              <div className="space-y-4 lg:col-span-7">
                <h2
                  style={{
                    fontSize: "clamp(28px, 3.2vw, 36px)",
                    lineHeight: 1.12,
                    letterSpacing: "-0.03em",
                  }}
                  className="mb-6 font-extrabold text-[#2C0703]"
                >
                  Questions, answered
                </h2>
                {FAQS.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <motion.div
                      key={item.q}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ ...BUBBLY_SPRING, delay: idx * 0.05 }}
                      className="rounded-[20px] bg-white p-6"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                      >
                        <span className="text-[20px] font-bold text-[#2C0703]">
                          {item.q}
                        </span>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={TACTILE_SPRING}
                          className="shrink-0 text-[#890620]"
                        >
                          <ChevronDown className="h-5 w-5" />
                        </motion.span>
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={BUBBLY_SPRING}
                            className="overflow-hidden"
                          >
                            <p className="pt-3 text-[16px] leading-[1.6] text-[#6E6360]">
                              {item.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SECTION 5: WAITLIST CTA */}
          <section
            id="waitlist"
            className="mx-auto max-w-[1280px] px-6 pb-20 pt-8 md:px-10"
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={BUBBLY_SPRING}
              className="rounded-[24px] bg-[#2C0703] p-8 text-[#FAF6F3] md:p-14"
            >
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h2
                    style={{
                      fontSize: "clamp(28px, 3.2vw, 36px)",
                      lineHeight: 1.1,
                      letterSpacing: "-0.03em",
                    }}
                    className="max-w-[20ch] font-extrabold text-[#FAF6F3]"
                  >
                    Get your first live buyer signals this week.
                  </h2>
                  <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.55] text-[#DA9F93]">
                    Early-access spots open weekly for B2B founders and agencies.
                    Reserve your workspace now.
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <form
                    onSubmit={(e) => submitWaitlist(bottomEmail, e)}
                    className="flex flex-col gap-3 sm:flex-row"
                  >
                    <input
                      type="email"
                      required
                      value={bottomEmail}
                      onChange={(e) => setBottomEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="min-h-[44px] flex-1 rounded-full bg-white px-5 py-3 text-[16px] text-[#2C0703] outline-none placeholder:text-[#6E6360]"
                    />
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      transition={TACTILE_SPRING}
                      className="min-h-[44px] cursor-pointer rounded-full bg-[#890620] px-6 py-3 text-[16px] font-semibold text-[#FAF6F3]"
                    >
                      {isSubmitting ? "Reserving..." : "Join Waitlist"}
                    </motion.button>
                  </form>
                </div>
              </div>
            </motion.div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 pb-10 pt-4 text-[14px] text-[#6E6360] md:px-10">
          <span>Orbent · B2B buyer-intent signals</span>
          <div className="flex items-center gap-6">
            <a href="/privacy" className="hover:text-[#2C0703]">
              Privacy
            </a>
            <a href="/terms" className="hover:text-[#2C0703]">
              Terms
            </a>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
