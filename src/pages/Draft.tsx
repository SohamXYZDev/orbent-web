import * as React from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const FONT_STYLE = {
  fontFamily: '"Clash Grotesk", system-ui, sans-serif',
} as const;

const STAGE_NOTCH_CLIP =
  "polygon(72px 0, 100% 0, 100% 100%, 0 100%, 0 72px)";

type TrackKey = "crm" | "discord" | "email";

interface IntentThread {
  id: string;
  source: string;
  author: string;
  time: string;
  score: number;
  title: string;
  excerpt: string;
  draftReply: string;
}

const TRACKS: {
  id: TrackKey;
  label: string;
  threads: IntentThread[];
}[] = [
  {
    id: "crm",
    label: "CRM complaints",
    threads: [
      {
        id: "crm-1",
        source: "r/SaaS",
        author: "u/marcus_ops",
        time: "14m ago",
        score: 96,
        title: "HubSpot renewal jumped 40% with zero new seats — what are teams switching to?",
        excerpt:
          "We only use pipeline tracking and basic email sequences for 6 reps, and our annual quote just doubled.",
        draftReply:
          "If you only need pipeline + sequences for 6 reps, migrating takes under an afternoon if you export deals as CSV first. Happy to share the 3-column mapping template we used when leaving HubSpot.",
      },
      {
        id: "crm-2",
        source: "X · @founders",
        author: "@elena_b2b",
        time: "38m ago",
        score: 91,
        title: "Salesforce admin retainer is costing more than our SDRs.",
        excerpt:
          "Looking for a lighter CRM that doesn't require a consultant every time we add a custom stage.",
        draftReply:
          "Stage rules shouldn't need a consultant — tools with native webhook triggers let your ops lead change stages in 2 minutes. Want a quick checklist of what to verify before migrating?",
      },
      {
        id: "crm-3",
        source: "r/Entrepreneur",
        author: "u/devon_builds",
        time: "1h ago",
        score: 88,
        title: "Spent $400 on a cold lead list and 60% bounced.",
        excerpt:
          "Static Apollo exports feel completely dead this quarter. How are people finding warm B2B buyers?",
        draftReply:
          "Static lists decay fast — tracking live threads where founders complain about their current tool converts far better than cold blasts. Happy to pull 5 recent matches for your niche.",
      },
    ],
  },
  {
    id: "discord",
    label: "Discord billing",
    threads: [
      {
        id: "disc-1",
        source: "r/discordapp",
        author: "u/trent_alpha",
        time: "9m ago",
        score: 95,
        title: "Whop + Stripe fees are eating 11% of our paid community margin",
        excerpt:
          "We do $18k/mo in trading alerts and want payouts straight into our own Stripe account with auto role sync.",
        draftReply:
          "If you already have Stripe, you can keep 100% of payouts directly on your account and let a role-sync bot handle checkout-to-Discord permissions in under 2 seconds.",
      },
      {
        id: "disc-2",
        source: "X · @creators",
        author: "@kyle_picks",
        time: "42m ago",
        score: 89,
        title: "LaunchPass failed to revoke 14 expired members last week",
        excerpt:
          "Had to manually audit Discord roles on Sunday night because failed renewals stayed inside VIP.",
        draftReply:
          "Webhook-driven role sync with a nightly reconciliation sweep catches expired renewals automatically so you never audit roles by hand.",
      },
    ],
  },
  {
    id: "email",
    label: "Cold email",
    threads: [
      {
        id: "mail-1",
        source: "r/SaaS",
        author: "u/nina_growth",
        time: "19m ago",
        score: 94,
        title: "Reply rates dropped below 1% on 5,000 cold emails — what actually works?",
        excerpt:
          "Warmup pools and spintax aren't saving generic outbound anymore. Need higher-intent channels.",
        draftReply:
          "Volume outbound is saturated — replying to 10 people a day who posted that week about the exact problem you fix consistently beats 5,000 cold sends.",
      },
      {
        id: "mail-2",
        source: "r/startups",
        author: "u/samir_dev",
        time: "51m ago",
        score: 87,
        title: "Google Postmaster flagged our secondary domain after 3 days",
        excerpt:
          "Trying to get our first 15 agency clients without burning another batch of domains.",
        draftReply:
          "Pause domain blasts for your first 15 clients and reply directly to founders asking for vendor recommendations on Reddit and X.",
      },
    ],
  },
];

interface StageSpec {
  id: string;
  name: string;
  clauseLine1: string;
  clauseLine2: string;
  fragmentTitle: string;
  fragmentMeta: string;
  rows: { label: string; value: string; tone?: "accent" | "muted" }[];
}

const STAGES: StageSpec[] = [
  {
    id: "listen",
    name: "Listen",
    clauseLine1: "Listen across public",
    clauseLine2: "buyer conversations",
    fragmentTitle: "Live stream · 14 sources",
    fragmentMeta: "r/SaaS · r/Entrepreneur · X · HN",
    rows: [
      { label: "r/SaaS · 4m ago", value: "\"Looking for a lighter alternative to...\"", tone: "accent" },
      { label: "X · 11m ago", value: "\"Our renewal doubled this month\"", tone: "muted" },
      { label: "HN · 23m ago", value: "\"Anyone switched off legacy billing?\"", tone: "muted" },
    ],
  },
  {
    id: "score",
    name: "Score",
    clauseLine1: "Score urgency and",
    clauseLine2: "switching intent",
    fragmentTitle: "Intent classifier · v2",
    fragmentMeta: "Semantic pain + budget signals",
    rows: [
      { label: "Explicit vendor switch", value: "96 / 100", tone: "accent" },
      { label: "Pricing frustration", value: "89 / 100", tone: "accent" },
      { label: "Generic self-promo", value: "12 / 100 · dropped", tone: "muted" },
    ],
  },
  {
    id: "filter",
    name: "Filter",
    clauseLine1: "Filter out spam",
    clauseLine2: "before it pings",
    fragmentTitle: "Noise gate · 94% pruned",
    fragmentMeta: "Only threads with real buyers",
    rows: [
      { label: "Raw posts scanned (24h)", value: "4,820" },
      { label: "Low-intent & bots removed", value: "-4,781", tone: "muted" },
      { label: "Qualified buyer threads", value: "39 ready", tone: "accent" },
    ],
  },
  {
    id: "reply",
    name: "Reply",
    clauseLine1: "Reply with context",
    clauseLine2: "while it is warm",
    fragmentTitle: "Draft ready · Slack & Discord",
    fragmentMeta: "2-sentence helpful answer",
    rows: [
      { label: "Thread", value: "r/SaaS · u/marcus_ops" },
      { label: "Angle", value: "CSV 3-col migration note", tone: "accent" },
      { label: "Alert latency", value: "42 seconds", tone: "accent" },
    ],
  },
];

interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  cta: string;
}

const PLANS: PricingPlan[] = [
  {
    id: "scout",
    name: "Scout",
    price: "$0",
    period: "forever · 10 signals / mo",
    description:
      "Track one product keyword across Reddit and Hacker News. Enough to catch your first five warm conversations and validate outbound without burning domains.",
    cta: "Start Scout",
  },
  {
    id: "growth",
    name: "Growth",
    price: "$49",
    period: "per month · unlimited signals",
    description:
      "Monitor up to 15 competitor names, pain phrases, and buying questions across Reddit, X, and Discord directories with instant Slack alerts and thread-matched reply drafts.",
    cta: "Start Growth",
  },
  {
    id: "agency",
    name: "Agency",
    price: "$149",
    period: "per month · 10 client workspaces",
    description:
      "Separate keyword feeds, dedicated Slack webhooks, and CSV exports for B2B lead-gen agencies running intent-based outreach for multiple SaaS clients.",
    cta: "Start Agency",
  },
];

const FAQS = [
  {
    q: "How is Orbent different from keyword alerts?",
    a: "Keyword alerts flood you with self-promotion, job posts, and unrelated chatter. Orbent classifies whether the author is actually frustrated with an incumbent, asking for alternatives, or ready to buy before sending a single ping.",
  },
  {
    q: "Does Orbent auto-post replies for me?",
    a: "Never. Auto-reply bots get domains and Reddit accounts banned in days. Orbent surfaces the live thread and drafts a concise, context-aware reply you can review and send yourself in ten seconds.",
  },
  {
    q: "Which platforms does Orbent monitor?",
    a: "Reddit, X, Hacker News, and public niche communities. You can filter by subreddit, recency, and minimum intent score so your feed stays signal-dense.",
  },
  {
    q: "How fast do signals arrive after someone posts?",
    a: "High-priority competitor complaints and vendor-switch questions trigger Slack, Discord, or email alerts within 60 seconds of appearing.",
  },
  {
    q: "Can I use it if I have zero users yet?",
    a: "Yes. Early-stage founders use Orbent to find their first 10 to 20 users by showing up helpfully in the exact threads where buyers describe the problem.",
  },
  {
    q: "Can I cancel or pause anytime?",
    a: "Yes. Monthly plans have no contracts or setup fees, and you can export your matched threads or pause monitoring in one click.",
  },
];

export default function OrbentDraft() {
  const prefersReducedMotion = useReducedMotion();

  const [activeTrack, setActiveTrack] = React.useState<TrackKey>("crm");
  const [selectedThreadId, setSelectedThreadId] = React.useState<string>("crm-1");
  const [stageIndex, setStageIndex] = React.useState<number>(1);
  const [selectedPlanId, setSelectedPlanId] = React.useState<string>("growth");

  const [email, setEmail] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [waitlistMsg, setWaitlistMsg] = React.useState<string | null>(null);
  const [waitlistErr, setWaitlistErr] = React.useState<string | null>(null);

  const currentTrack =
    TRACKS.find((t) => t.id === activeTrack) ?? TRACKS[0];
  const currentThread =
    currentTrack.threads.find((t) => t.id === selectedThreadId) ??
    currentTrack.threads[0];
  const currentStage = STAGES[stageIndex] ?? STAGES[0];
  const currentPlan =
    PLANS.find((p) => p.id === selectedPlanId) ?? PLANS[1];

  const handleTrackChange = (trackId: TrackKey) => {
    setActiveTrack(trackId);
    const nextTrack = TRACKS.find((t) => t.id === trackId);
    if (nextTrack?.threads[0]) {
      setSelectedThreadId(nextTrack.threads[0].id);
    }
  };

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || submitting) return;
    setSubmitting(true);
    setWaitlistErr(null);
    setWaitlistMsg(null);
    try {
      const res = await fetch("https://www.sohamxyz.com/api/orbent-waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), source: "orbent-draft" }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "Could not join waitlist right now.");
      }
      setWaitlistMsg("You are on the early-access list. First signals arrive soon.");
      setEmail("");
    } catch (err) {
      setWaitlistErr(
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
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.18 as const },
          transition: { duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <div
      style={FONT_STYLE}
      className="min-h-[100svh] bg-[#161c1a] text-[#e3e2da] antialiased selection:bg-[#9fc7b8] selection:text-[#161c1a]"
    >
      <link rel="preconnect" href="https://api.fontshare.com" />
      <link
        rel="preconnect"
        href="https://cdn.fontshare.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://api.fontshare.com/v2/css?f[]=clash-grotesk@400,500&display=swap"
        rel="stylesheet"
      />

      {/* Plain flat navigation — wordmark left, 4 links right */}
      <header className="w-full bg-[#161c1a]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-7 md:px-10">
          <Link
            to="/draft"
            className="text-[20px] font-medium tracking-[-0.02em] text-[#e3e2da]"
          >
            Orbent
          </Link>

          <nav
            aria-label="Primary"
            className="flex items-center gap-6 text-[15px] text-[#e3e2da] md:gap-8"
          >
            <a href="#workflow" className="transition-colors hover:text-[#9fc7b8]">
              Workflow
            </a>
            <a href="#capabilities" className="transition-colors hover:text-[#9fc7b8]">
              Signals
            </a>
            <a href="#pricing" className="transition-colors hover:text-[#9fc7b8]">
              Pricing
            </a>
            <a href="#questions" className="hidden transition-colors hover:text-[#9fc7b8] sm:inline">
              Questions
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO — Fragment on a shaped stage */}
        <section className="relative overflow-hidden bg-[#161c1a] pt-10 pb-0 lg:pt-16">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-6 md:px-10 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="pb-6 lg:col-span-5 lg:pb-20">
              <motion.h1
                initial={false}
                animate={prefersReducedMotion ? undefined : { y: [12, 0] }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  fontSize: "clamp(44px, 5.2vw, 76px)",
                  lineHeight: 0.95,
                  letterSpacing: "-0.03em",
                }}
                className="font-normal text-[#e3e2da]"
              >
                Catch buyers before
                <br />
                they pick a vendor
              </motion.h1>

              <p className="mt-7 max-w-[40ch] text-[18px] leading-[1.45] text-[#e3e2da]">
                Orbent monitors Reddit, X, and founder communities for live
                competitor complaints and buying questions, then drafts your
                reply.
              </p>

              <div className="mt-8">
                <a
                  href="#waitlist"
                  className="inline-flex items-center justify-center bg-[#9fc7b8] px-6 py-3.5 text-[15px] font-medium text-[#161c1a] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
                >
                  Join the waitlist
                </a>
              </div>
            </div>

            {/* Shaped pale-jade stage bleeding right & bottom */}
            <div className="lg:col-span-7">
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { clipPath: "inset(100% 0 0 0)" }
                }
                animate={{ clipPath: STAGE_NOTCH_CLIP }}
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                style={{ clipPath: STAGE_NOTCH_CLIP }}
                className="bg-[#9fc7b8] pt-10 pl-5 pr-5 pb-0 md:pt-14 md:pl-14 md:pr-10"
              >
                {/* Live interactive Orbent signal engine fragment */}
                <div
                  data-ui="orbent-live-feed"
                  className="w-full rounded-t-[10px] bg-[#111614] p-5 text-[#e3e2da] md:p-7"
                >
                  {/* Track switcher inside data-ui */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#252f2b] pb-4">
                    <span className="text-[14px] font-medium text-[#e3e2da]">
                      Live buyer-intent stream
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {TRACKS.map((track) => {
                        const active = track.id === activeTrack;
                        return (
                          <button
                            key={track.id}
                            type="button"
                            onClick={() => handleTrackChange(track.id)}
                            className={`rounded-[6px] px-3 py-1.5 text-[13px] transition-colors ${
                              active
                                ? "bg-[#9fc7b8] font-medium text-[#161c1a]"
                                : "bg-[#1b221f] text-[#8e948d] hover:text-[#e3e2da]"
                            }`}
                          >
                            {track.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Interactive thread rows */}
                  <div className="mt-4 space-y-2">
                    {currentTrack.threads.map((thread) => {
                      const selected = thread.id === currentThread.id;
                      return (
                        <button
                          key={thread.id}
                          type="button"
                          onClick={() => setSelectedThreadId(thread.id)}
                          className={`w-full rounded-[6px] border p-3.5 text-left transition-colors ${
                            selected
                              ? "border-[#9fc7b8]/50 bg-[#1a221f]"
                              : "border-[#222a27] bg-[#161c1a] hover:border-[#323d39]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3 text-[13px]">
                            <span className="text-[#8e948d]">
                              {thread.source} · {thread.author} · {thread.time}
                            </span>
                            <span className="font-medium tabular-nums text-[#9fc7b8]">
                              {thread.score} intent
                            </span>
                          </div>
                          <div className="mt-1 text-[15px] font-medium text-[#e3e2da]">
                            {thread.title}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active drafted reply preview */}
                  <div className="mt-4 rounded-[6px] border border-[#252f2b] bg-[#181f1c] p-4">
                    <div className="text-[13px] font-medium text-[#9fc7b8]">
                      Suggested reply for {currentThread.author}
                    </div>
                    <p className="mt-1.5 text-[14px] leading-[1.45] text-[#e3e2da]">
                      {currentThread.draftReply}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 1 — HOW IT WORKS: Drag through the stages (50/50 split) */}
        <section id="workflow" className="mt-28 md:mt-40">
          <div className="grid min-h-[78svh] lg:grid-cols-2">
            {/* Left field */}
            <div className="flex flex-col justify-between bg-[#111614] px-6 py-12 md:px-12 md:py-16">
              <motion.h2
                key={currentStage.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                style={{
                  fontSize: "clamp(38px, 4.4vw, 68px)",
                  lineHeight: 0.96,
                  letterSpacing: "-0.03em",
                }}
                className="font-normal text-[#e3e2da]"
              >
                {currentStage.clauseLine1}
                <br />
                {currentStage.clauseLine2}
              </motion.h2>

              <p className="mt-8 max-w-[36ch] text-[17px] leading-[1.45] text-[#8e948d]">
                Drag or select any stage below to see how raw social chatter
                becomes a warm buyer conversation.
              </p>
            </div>

            {/* Right field */}
            <div className="flex items-center justify-center bg-[#1f2725] px-6 py-12 md:px-12 md:py-16">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.id}
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  data-ui="stage-preview"
                  className="w-full max-w-[440px] rounded-[8px] border border-[#2d3834] bg-[#161c1a] p-6"
                >
                  <div className="text-[15px] font-medium text-[#e3e2da]">
                    {currentStage.fragmentTitle}
                  </div>
                  <div className="mt-1 text-[13px] text-[#8e948d]">
                    {currentStage.fragmentMeta}
                  </div>

                  <div className="mt-5 space-y-2.5">
                    {currentStage.rows.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-3 rounded-[6px] bg-[#1f2725] px-3.5 py-2.5 text-[14px]"
                      >
                        <span className="text-[#e3e2da]">{row.label}</span>
                        <span
                          className={
                            row.tone === "accent"
                              ? "font-medium tabular-nums text-[#9fc7b8]"
                              : "tabular-nums text-[#8e948d]"
                          }
                        >
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Full-width stage slider bar */}
          <div className="bg-[#111614] px-6 py-8 md:px-12">
            <input
              type="range"
              min={0}
              max={3}
              step={1}
              aria-label="Workflow stage"
              value={stageIndex}
              onChange={(e) => setStageIndex(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none bg-[#252f2b] accent-[#9fc7b8]"
            />
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {STAGES.map((stage, idx) => {
                const active = idx === stageIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setStageIndex(idx)}
                    className={`text-left text-[16px] transition-colors ${
                      active
                        ? "font-medium text-[#e3e2da]"
                        : "text-[#8e948d] hover:text-[#e3e2da]"
                    }`}
                  >
                    {stage.name}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 2 — FEATURES: Small proof beside text (single-column sequence) */}
        <section
          id="capabilities"
          className="mx-auto mt-28 max-w-[1440px] px-6 md:mt-40 md:px-10"
        >
          <div className="mx-auto max-w-[720px]">
            <motion.h2
              {...reveal(0)}
              style={{
                fontSize: "clamp(28px, 3vw, 40px)",
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
              }}
              className="font-normal text-[#e3e2da]"
            >
              Built for warm replies, not spam
            </motion.h2>

            <div className="mt-16 space-y-24">
              {/* Module 1 */}
              <motion.div
                {...reveal(0.04)}
                className="flex flex-col gap-6 sm:flex-row sm:items-start"
              >
                <div
                  data-ui="proof-competitor"
                  className="w-full shrink-0 rounded-[8px] bg-[#1f2725] p-4 sm:w-[360px]"
                >
                  <div className="text-[13px] text-[#8e948d]">
                    Competitor tracker · 3 alerts
                  </div>
                  <div className="mt-2.5 space-y-2 text-[14px]">
                    <div className="rounded-[6px] bg-[#161c1a] px-3 py-2 text-[#e3e2da]">
                      “Anyone leaving Apollo for better data?”
                    </div>
                    <div className="rounded-[6px] bg-[#161c1a] px-3 py-2 text-[#9fc7b8]">
                      Match: competitor frustration · 93
                    </div>
                  </div>
                </div>
                <div className="max-w-[260px]">
                  <h3 className="text-[18px] font-medium text-[#e3e2da]">
                    Competitor complaints
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.45] text-[#8e948d]">
                    Catch users the moment they ask for an alternative to an
                    incumbent you replace.
                  </p>
                </div>
              </motion.div>

              {/* Module 2 */}
              <motion.div
                {...reveal(0.06)}
                className="flex flex-col gap-6 sm:flex-row sm:items-start"
              >
                <div
                  data-ui="proof-filter"
                  className="w-full shrink-0 rounded-[8px] bg-[#1f2725] p-4 sm:w-[360px]"
                >
                  <div className="flex items-center justify-between text-[13px] text-[#8e948d]">
                    <span>Intent threshold</span>
                    <span className="tabular-nums text-[#9fc7b8]">80+</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between rounded-[6px] bg-[#161c1a] px-3 py-2.5 text-[14px]">
                    <span>Self-promotion posts</span>
                    <span className="text-[#8e948d]">Excluded</span>
                  </div>
                </div>
                <div className="max-w-[260px]">
                  <h3 className="text-[18px] font-medium text-[#e3e2da]">
                    Zero-noise scoring
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.45] text-[#8e948d]">
                    Separate genuine buyer questions from vendor spam, memes,
                    and generic launch threads.
                  </p>
                </div>
              </motion.div>

              {/* Module 3 */}
              <motion.div
                {...reveal(0.08)}
                className="flex flex-col gap-6 sm:flex-row sm:items-start"
              >
                <div
                  data-ui="proof-draft"
                  className="w-full shrink-0 rounded-[8px] bg-[#1f2725] p-4 sm:w-[360px]"
                >
                  <div className="text-[13px] text-[#8e948d]">
                    Reply draft · 38 words
                  </div>
                  <div className="mt-2 rounded-[6px] bg-[#161c1a] p-3 text-[14px] leading-[1.4] text-[#e3e2da]">
                    “Static lists decay fast — tracking live threads where buyers
                    ask for alternatives converts higher.”
                  </div>
                </div>
                <div className="max-w-[260px]">
                  <h3 className="text-[18px] font-medium text-[#e3e2da]">
                    Thread-matched drafts
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.45] text-[#8e948d]">
                    Every signal includes a concise two-sentence reply tailored
                    to what the author actually wrote.
                  </p>
                </div>
              </motion.div>

              {/* Module 4 */}
              <motion.div
                {...reveal(0.1)}
                className="flex flex-col gap-6 sm:flex-row sm:items-start"
              >
                <div
                  data-ui="proof-webhook"
                  className="w-full shrink-0 rounded-[8px] bg-[#1f2725] p-4 sm:w-[360px]"
                >
                  <div className="flex items-center justify-between text-[13px] text-[#8e948d]">
                    <span>#sales-signals</span>
                    <span className="text-[#9fc7b8]">42s latency</span>
                  </div>
                  <div className="mt-2.5 rounded-[6px] bg-[#161c1a] px-3 py-2 text-[14px] text-[#e3e2da]">
                    New 96-intent lead in r/SaaS
                  </div>
                </div>
                <div className="max-w-[260px]">
                  <h3 className="text-[18px] font-medium text-[#e3e2da]">
                    Instant Slack &amp; Discord pings
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.45] text-[#8e948d]">
                    Route high-intent threads straight into your team channel
                    while the conversation is still active.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 3 — PRICING: Plan names, one live figure */}
        <section
          id="pricing"
          className="mx-auto mt-32 max-w-[1440px] px-6 md:mt-44 md:px-10"
        >
          <div className="grid gap-12 md:grid-cols-12 md:items-start">
            <div className="flex flex-col items-start gap-3 md:col-span-5">
              {PLANS.map((plan) => {
                const selected = plan.id === currentPlan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlanId(plan.id)}
                    onFocus={() => setSelectedPlanId(plan.id)}
                    style={{
                      fontSize: "clamp(38px, 5vw, 68px)",
                      lineHeight: 1.08,
                      letterSpacing: "-0.03em",
                    }}
                    className={`flex items-center gap-4 text-left font-normal transition-colors duration-150 ${
                      selected
                        ? "text-[#e3e2da]"
                        : "text-[#8e948d] hover:text-[#e3e2da]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`inline-block h-[0.28em] w-[0.28em] rounded-full bg-[#9fc7b8] transition-opacity duration-150 ${
                        selected ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <span>{plan.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-[8px] bg-[#1f2725] p-8 md:col-span-7 md:p-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPlan.id}
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex flex-wrap items-baseline gap-4">
                    <span
                      style={{
                        fontSize: "clamp(52px, 7.5vw, 108px)",
                        lineHeight: 0.9,
                        letterSpacing: "-0.04em",
                      }}
                      className="font-normal tabular-nums text-[#e3e2da]"
                    >
                      {currentPlan.price}
                    </span>
                    <span className="text-[18px] text-[#8e948d]">
                      {currentPlan.period}
                    </span>
                  </div>

                  <p className="mt-6 max-w-[48ch] text-[18px] leading-[1.5] text-[#e3e2da]">
                    {currentPlan.description}
                  </p>

                  <div className="mt-8">
                    <a
                      href="#waitlist"
                      className="inline-flex items-center justify-center bg-[#9fc7b8] px-6 py-3.5 text-[15px] font-medium text-[#161c1a] transition-transform duration-150 hover:-translate-y-0.5"
                    >
                      {currentPlan.cta}
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* SECTION 4 — FAQ: Accordion of filled tiles */}
        <section
          id="questions"
          className="mx-auto mt-32 max-w-[1440px] px-6 md:mt-44 md:px-10"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <h2
                style={{
                  fontSize: "clamp(32px, 3.8vw, 52px)",
                  lineHeight: 1.0,
                  letterSpacing: "-0.03em",
                }}
                className="font-normal text-[#e3e2da]"
              >
                Questions,
                <br />
                answered plainly
              </h2>
            </div>

            <div className="space-y-2 lg:col-span-8">
              {FAQS.map((item, idx) => (
                <details
                  key={item.q}
                  name="orbent-faq"
                  open={idx === 0}
                  className="group rounded-[8px] bg-[#1f2725] text-[#e3e2da] transition-colors open:bg-[#9fc7b8] open:text-[#161c1a]"
                >
                  <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-[19px] font-medium leading-[1.25] [&::-webkit-details-marker]:hidden">
                    <span>{item.q}</span>
                    <span
                      aria-hidden="true"
                      className="relative h-4 w-4 shrink-0"
                    >
                      <span className="absolute left-0 top-1/2 h-[2.5px] w-4 -translate-y-1/2 bg-current" />
                      <span className="absolute left-1/2 top-0 h-4 w-[2.5px] -translate-x-1/2 bg-current transition-transform duration-150 group-open:rotate-90 group-open:opacity-0" />
                    </span>
                  </summary>
                  <div className="px-6 pb-6">
                    <p className="max-w-[52ch] text-[17px] leading-[1.5] opacity-90">
                      {item.a}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5 — CTA: A sentence with a blank */}
        <section
          id="waitlist"
          className="mx-auto mt-32 max-w-[1440px] px-6 md:mt-44 md:px-10"
        >
          <form onSubmit={handleWaitlistSubmit} className="max-w-[1120px]">
            <div
              style={{
                fontSize: "clamp(28px, 4.4vw, 60px)",
                lineHeight: 1.25,
                letterSpacing: "-0.025em",
              }}
              className="font-normal text-[#e3e2da]"
            >
              <span>Send live buyer signals to </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                aria-label="Work email"
                className="mx-1 inline-block h-[1.22em] w-full max-w-[10em] bg-[#1f2725] px-3 text-[#e3e2da] placeholder:text-[#8e948d] focus:outline-none focus:ring-2 focus:ring-[#9fc7b8] sm:w-[8.5em]"
              />
              <span> </span>
              <button
                type="submit"
                disabled={submitting}
                className="mt-2 inline-flex h-[1.22em] items-center justify-center bg-[#9fc7b8] px-4 font-medium text-[#161c1a] transition-transform duration-150 hover:-translate-y-0.5 disabled:opacity-50 sm:mt-0"
              >
                {submitting ? "Sending..." : "now."}
              </button>
            </div>

            <p className="mt-5 text-[16px] text-[#8e948d]">
              {waitlistMsg ? (
                <span className="text-[#9fc7b8]">{waitlistMsg}</span>
              ) : waitlistErr ? (
                <span className="text-[#f4a5a5]">{waitlistErr}</span>
              ) : (
                "Early access rolls out weekly. No spam, no shared lists."
              )}
            </p>
          </form>
        </section>
      </main>

      {/* SECTION 6 — FOOTER: A single quiet line after empty ground */}
      <footer className="mt-[22svh] pb-8">
        <div className="mx-auto grid max-w-[1440px] gap-4 px-6 text-[15px] md:grid-cols-[1fr_auto_1fr] md:items-center md:px-10">
          <div className="text-[#8e948d]">Orbent · Buyer-intent signals</div>
          <div className="flex items-center gap-6 text-[#e3e2da]">
            <a href="#workflow" className="hover:text-[#9fc7b8]">
              Workflow
            </a>
            <a href="#capabilities" className="hover:text-[#9fc7b8]">
              Signals
            </a>
            <a href="#pricing" className="hover:text-[#9fc7b8]">
              Pricing
            </a>
          </div>
          <div className="flex items-center gap-6 md:justify-end">
            <span className="text-[#8e948d]">2026</span>
            <Link to="/privacy" className="text-[#e3e2da] hover:text-[#9fc7b8]">
              Privacy
            </Link>
            <Link to="/terms" className="text-[#e3e2da] hover:text-[#9fc7b8]">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
