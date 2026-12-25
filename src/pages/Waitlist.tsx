import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView, MotionConfig } from "framer-motion";
import { 
  Zap, 
  Bell, 
  Copy, 
  CheckCheck, 
  Globe, 
  ChevronDown,
  CheckCircle2,
  Flame,
  MessageSquare
} from "lucide-react";

// Bubbly spring physics presets
const BUBBLY_SPRING = {
  type: "spring",
  stiffness: 120,
  damping: 14,
  mass: 0.8
} as const;

const TACTILE_SPRING = {
  type: "spring",
  stiffness: 350,
  damping: 20
} as const;

// The 3 Demo Leads from the mockup
const DEMO_LEADS = [
  {
    id: "reddit_saas",
    platform: "Reddit",
    platformShort: "r/",
    platformBg: "bg-[#B92B00]",
    subreddit: "r/SaaS",
    timeAgo: "8m ago",
    intent: 98,
    quote: "Looking for an automated B2B customer acquisition tool on Reddit with custom intent scoring.",
    target: "Target: Founder / SaaS",
    draftPitch: "Hey! Saw your note on r/SaaS looking for an automated B2B customer acquisition tool. We built an omnichannel engine that scores commercial intent and delivers pre-qualified conversations straight to your Slack/Discord. Happy to share a quick 2-minute Loom teardown if you're evaluating setups."
  },
  {
    id: "twitter_growth",
    platform: "X (Twitter)",
    platformShort: "𝕏",
    platformBg: "bg-[#0C65A5]",
    subreddit: "@growth_lead",
    timeAgo: "14m ago",
    intent: 98,
    quote: "Who makes the best intent monitoring tool for B2B? Need to spot active buyers before competitors.",
    target: "Reach: 14.2k followers",
    draftPitch: "Hey @growth_lead, saw your tweet re: B2B intent monitoring. Most legacy tools only do fuzzy keyword matches (90% spam); our engine evaluates real purchasing signals across Reddit, X, and LinkedIn within minutes of a post going live. Open to sending over our agency benchmark breakdown?"
  },
  {
    id: "linkedin_vp",
    platform: "LinkedIn",
    platformShort: "in",
    platformBg: "bg-[#0A66C2]",
    subreddit: "VP of Growth",
    timeAgo: "22m ago",
    intent: 98,
    quote: "Evaluating social listening platforms to capture in-market enterprise buyer discussions.",
    target: "Company: Series B FinTech",
    draftPitch: "Hi there, saw your post evaluating social listening platforms. If your focus is capturing in-market enterprise buyer discussions rather than passive sentiment charts, our system filters specifically for commercial RFP/hiring signals. Would be glad to share how our agency partners use this."
  }
];

// Value Pillars Data
const PILLARS = [
  {
    icon: Globe,
    title: "Omnichannel Social Signals",
    desc: "Tracks Reddit, X, and LinkedIn for posts where founders ask for agency recommendations, complain about current tools, or look for outside help."
  },
  {
    icon: Flame,
    title: "Semantic Commercial Intent",
    desc: "Filters out job seekers, self-promo, and people looking for free advice. You only see threads from people with an actual project and budget."
  },
  {
    icon: MessageSquare,
    title: "Engineered Warm Outreach",
    desc: "Gives you a relevant way into the conversation based on what they posted, so your reply sounds like a helpful peer rather than a cold pitch."
  }
];

// How It Works Steps Data
const STEPS = [
  {
    num: "01",
    title: "Community Monitoring",
    desc: "We monitor relevant subreddits, founder discussions on X, and executive posts on LinkedIn in real time, detecting buying conversations the moment they are posted."
  },
  {
    num: "02",
    title: "Intent Scoring",
    desc: "Semantic models filter out chatter, disqualifying job seekers, students, and self-promotion. Only threads showing clear commercial intent and budget triggers are surfaced."
  },
  {
    num: "03",
    title: "Tailored Warm Outreach",
    desc: "Instead of generic cold templates that get reported for spam, you get context-aware, helpful entry angles tailored to the prospect's exact problem."
  }
];

// Silky smooth physical easing (buoyant glide, soft settle)
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

// Pure feathered radial-gradient ambient orb (compositor-only transforms, zero per-frame CSS blur)
function AmbientOrb({ variant }: { variant: "topLeft" | "bottomRight" }) {
  const isTopLeft = variant === "topLeft";
  return (
    <motion.div
      animate={
        isTopLeft
          ? { scale: [1, 1.08, 1], x: [0, 15, 0], y: [0, -12, 0] }
          : { scale: [1, 1.1, 1], x: [0, -18, 0], y: [0, 14, 0] }
      }
      transition={{
        duration: isTopLeft ? 7 : 9,
        repeat: Infinity,
        ease: "easeInOut",
        delay: isTopLeft ? 0 : 1,
      }}
      style={{
        background: isTopLeft
          ? "radial-gradient(circle, rgba(137, 6, 32, 0.20) 0%, rgba(182, 70, 95, 0.11) 30%, rgba(218, 159, 147, 0.05) 54%, transparent 72%)"
          : "radial-gradient(circle, rgba(137, 6, 32, 0.22) 0%, rgba(182, 70, 95, 0.12) 30%, rgba(218, 159, 147, 0.05) 54%, transparent 72%)",
      }}
      className={
        isTopLeft
          ? "absolute -top-16 -left-16 sm:-left-10 lg:left-0 w-[560px] h-[480px] rounded-full pointer-events-none will-change-transform"
          : "absolute -bottom-24 -right-16 sm:-right-10 lg:right-0 w-[620px] h-[520px] rounded-full pointer-events-none will-change-transform"
      }
    />
  );
}

// Reusable Animated Number Badge for Intent Scoring (Smooth 60fps RAF without React re-render overhead)
function AnimatedIntentBadge({ target = 98, delay = 0.35 }: { target?: number; delay?: number }) {
  const numRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.5 });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    let rafId: number;
    let startTime: number | null = null;
    const duration = 1200;

    const timer = setTimeout(() => {
      function tick(now: number) {
        if (!startTime) startTime = now;
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const val = Math.round(target * easeOutCubic(progress));

        if (numRef.current) {
          numRef.current.textContent = String(val);
        }

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      }
      rafId = requestAnimationFrame(tick);
    }, delay * 1000);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
    };
  }, [isInView, target, delay]);

  return (
    <motion.span 
      ref={containerRef}
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 140, damping: 14, delay }}
      className="flex items-center gap-1 text-[#C8561C] text-[11px] font-black tabular-nums whitespace-nowrap shrink-0 will-change-transform"
    >
      <Zap className="w-3 h-3 fill-[#C8561C]" />
      <span><span ref={numRef} className="inline-block min-w-[2ch] text-right">0</span>% Intent</span>
    </motion.span>
  );
}

// Isolated ROI Simulator (Zero React re-renders during intro animation or slider dragging)
const RoiSimulator = React.memo(function RoiSimulator({ onJoinClick }: { onJoinClick: () => void }) {
  const hasAnimatedRoi = useRef(false);
  const isUserInteracting = useRef(false);
  const rafIdRef = useRef<number | null>(null);

  const dealInputRef = useRef<HTMLInputElement>(null);
  const clientInputRef = useRef<HTMLInputElement>(null);
  const dealBadgeRef = useRef<HTMLSpanElement>(null);
  const clientBadgeRef = useRef<HTMLSpanElement>(null);
  const pipelineValRef = useRef<HTMLSpanElement>(null);

  const setSliderTrack = (input: HTMLInputElement | null, value: number, max: number) => {
    if (!input) return;
    const pct = Math.min(100, Math.max(0, (value / max) * 100));
    input.style.background = `linear-gradient(to right, #890620 0%, #890620 ${pct}%, rgba(44, 7, 3, 0.08) ${pct}%, rgba(44, 7, 3, 0.08) 100%)`;
  };

  const finalizeInteractiveSteps = () => {
    if (dealInputRef.current) dealInputRef.current.step = "100";
    if (clientInputRef.current) clientInputRef.current.step = "1";
  };

  const stopAutomatedAnimation = () => {
    isUserInteracting.current = true;
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    finalizeInteractiveSteps();
  };

  const triggerRoiAnimation = () => {
    if (hasAnimatedRoi.current || isUserInteracting.current) return;
    hasAnimatedRoi.current = true;

    const DURATION = 1500;
    let startTime: number | null = null;

    function tick(now: number) {
      if (isUserInteracting.current) return;
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / DURATION);
      const ease = easeOutCubic(progress);

      const floatDeal = 4500 * ease;
      const floatClients = 3 * ease;
      const curDeal = Math.round(floatDeal);
      const curClients = Math.round(floatClients);
      const curPipeline = Math.round(13500 * ease);

      if (dealInputRef.current) {
        dealInputRef.current.value = floatDeal.toFixed(2);
        setSliderTrack(dealInputRef.current, floatDeal, 15000);
      }
      if (dealBadgeRef.current) {
        dealBadgeRef.current.textContent = `$${curDeal.toLocaleString()}`;
      }

      if (clientInputRef.current) {
        clientInputRef.current.value = floatClients.toFixed(2);
        setSliderTrack(clientInputRef.current, floatClients, 15);
      }
      if (clientBadgeRef.current) {
        clientBadgeRef.current.textContent = `${curClients} ${curClients === 1 ? "client" : "clients"}`;
      }

      if (pipelineValRef.current) {
        pipelineValRef.current.textContent = `$${curPipeline.toLocaleString()}`;
      }

      if (progress < 1) {
        rafIdRef.current = requestAnimationFrame(tick);
      } else {
        rafIdRef.current = null;
        finalizeInteractiveSteps();
        if (dealInputRef.current) {
          dealInputRef.current.value = "4500";
          setSliderTrack(dealInputRef.current, 4500, 15000);
        }
        if (clientInputRef.current) {
          clientInputRef.current.value = "3";
          setSliderTrack(clientInputRef.current, 3, 15);
        }
      }
    }

    rafIdRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  const syncTotalsFromInputs = (rawDeal?: number, rawClients?: number) => {
    const dealRaw = rawDeal ?? Number(dealInputRef.current?.value ?? 4500);
    const clientsRaw = rawClients ?? Number(clientInputRef.current?.value ?? 3);

    const nextDeal = Math.max(500, Math.round(dealRaw / 100) * 100);
    const nextClients = Math.max(1, Math.round(clientsRaw));
    const nextPipeline = nextDeal * nextClients;

    if (dealInputRef.current && rawDeal !== undefined) {
      if (dealRaw < 500) dealInputRef.current.value = String(nextDeal);
      setSliderTrack(dealInputRef.current, nextDeal, 15000);
    }
    if (clientInputRef.current && rawClients !== undefined) {
      if (clientsRaw < 1) clientInputRef.current.value = String(nextClients);
      setSliderTrack(clientInputRef.current, nextClients, 15);
    }

    if (dealBadgeRef.current) dealBadgeRef.current.textContent = `$${nextDeal.toLocaleString()}`;
    if (clientBadgeRef.current) clientBadgeRef.current.textContent = `${nextClients} ${nextClients === 1 ? "client" : "clients"}`;
    if (pipelineValRef.current) pipelineValRef.current.textContent = `$${nextPipeline.toLocaleString()}`;
  };

  return (
    <section id="roi" className="py-24 relative">
      <AmbientOrb variant="topLeft" />

      <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          onViewportEnter={triggerRoiAnimation}
          transition={{ type: "spring", stiffness: 105, damping: 16 }}
          style={{
            background: "linear-gradient(135deg, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0.36) 48%, rgba(245, 230, 230, 0.36) 75%, rgba(137, 6, 32, 0.14) 100%)",
            backdropFilter: "blur(16px) saturate(150%)",
            WebkitBackdropFilter: "blur(16px) saturate(150%)",
            boxShadow: "0 30px 70px -15px rgba(43, 7, 5, 0.14), 0 10px 25px -5px rgba(137, 6, 32, 0.08), inset 0 2px 1.5px 0 rgba(255, 255, 255, 0.95), inset 0 -1.5px 2px 0 rgba(137, 6, 32, 0.18)"
          }}
          className="rounded-[32px] p-8 sm:p-12 border border-white/80 ring-1 ring-black/[0.04] space-y-9 will-change-[transform,opacity]"
        >
          <div className="text-center space-y-2.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2C0703] tracking-tight">
              Agency Client Revenue Simulator
            </h2>
            <p className="text-sm sm:text-base text-[#4A3E3B] max-w-xl mx-auto font-medium">
              See what capturing just 2–3 high-intent social conversations per month does for your bottom line.
            </p>
          </div>

          <div className="space-y-7 pt-2">
            {/* Slider 1: Deal Value */}
            <div className="space-y-2.5">
              <div className="flex justify-between items-center text-sm font-semibold">
                <span className="text-[#2C0703]">Average Client Deal Value:</span>
                <span
                  ref={dealBadgeRef}
                  className="text-[#890620] text-base font-bold bg-white/90 px-4 py-1 rounded-full border border-white shadow-2xs tabular-nums inline-block"
                >
                  $0
                </span>
              </div>
              <input
                ref={dealInputRef}
                type="range"
                aria-label="Average Deal Size"
                min={0}
                max={15000}
                step="any"
                defaultValue={0}
                onInput={(e) => {
                  stopAutomatedAnimation();
                  syncTotalsFromInputs(Number((e.target as HTMLInputElement).value), undefined);
                }}
                onPointerDown={stopAutomatedAnimation}
                onTouchStart={stopAutomatedAnimation}
                style={{
                  background: "linear-gradient(to right, #890620 0%, #890620 0%, rgba(44, 7, 3, 0.08) 0%, rgba(44, 7, 3, 0.08) 100%)"
                }}
                className="w-full accent-[#890620] cursor-pointer h-2.5 rounded-lg border border-white/60 shadow-inner"
              />
              <div className="flex justify-between text-[12px] text-[#5A4D4A] font-medium">
                <span>$500 (Retainer)</span>
                <span>$8,000 (Website)</span>
                <span>$15,000 (Full Sprint)</span>
              </div>
            </div>

            {/* Slider 2: Target Clients */}
            <div className="space-y-2.5">
              <div className="flex justify-between items-center text-sm font-semibold">
                <span className="text-[#2C0703]">Target New Clients / Month:</span>
                <span
                  ref={clientBadgeRef}
                  className="text-[#890620] text-base font-bold bg-white/90 px-4 py-1 rounded-full border border-white shadow-2xs tabular-nums inline-block"
                >
                  0 clients
                </span>
              </div>
              <input
                ref={clientInputRef}
                type="range"
                aria-label="Target New Clients Per Month"
                min={0}
                max={15}
                step="any"
                defaultValue={0}
                onInput={(e) => {
                  stopAutomatedAnimation();
                  syncTotalsFromInputs(undefined, Number((e.target as HTMLInputElement).value));
                }}
                onPointerDown={stopAutomatedAnimation}
                onTouchStart={stopAutomatedAnimation}
                style={{
                  background: "linear-gradient(to right, #890620 0%, #890620 0%, rgba(44, 7, 3, 0.08) 0%, rgba(44, 7, 3, 0.08) 100%)"
                }}
                className="w-full accent-[#890620] cursor-pointer h-2.5 rounded-lg border border-white/60 shadow-inner"
              />
              <div className="flex justify-between text-[12px] text-[#5A4D4A] font-medium">
                <span>1 client</span>
                <span>8 clients</span>
                <span>15 clients</span>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ type: "spring", stiffness: 115, damping: 16, delay: 0.15 }}
            style={{
              background: "linear-gradient(135deg, rgba(255, 255, 255, 0.82) 0%, rgba(255, 255, 255, 0.55) 55%, rgba(137, 6, 32, 0.08) 100%)",
              boxShadow: "0 15px 35px -5px rgba(43, 7, 5, 0.08), inset 0 1.5px 1px 0 rgba(255, 255, 255, 0.95), inset 0 -1px 1px 0 rgba(137, 6, 32, 0.12)"
            }}
            className="rounded-[24px] p-6 sm:p-7 border border-white/90 ring-1 ring-black/[0.03] flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left will-change-[transform,opacity]"
          >
            <div>
              <span className="text-xs text-[#5A4D4A] font-semibold uppercase tracking-wider">
                Projected New Monthly Pipeline
              </span>
              <div className="text-3xl sm:text-4xl font-black text-[#2C0703] pt-1 tabular-nums">
                <span ref={pipelineValRef}>$0</span> <span className="text-xs font-normal text-[#5A4D4A]">/ month</span>
              </div>
            </div>

            <motion.button
              type="button"
              onClick={onJoinClick}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              transition={TACTILE_SPRING}
              className="px-7 py-3.5 rounded-full bg-[#890620] hover:bg-[#700418] hover:shadow-[0_8px_24px_-4px_rgba(137,6,32,0.4)] text-white text-sm font-bold tracking-[-0.01em] transition-[background-color,box-shadow] duration-200 shadow-sm cursor-pointer will-change-transform"
            >
              Join Waitlist →
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
});

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [queueNumber, setQueueNumber] = useState<number>(151);
  const [errorMessage, setErrorMessage] = useState("");
  const [activeDraftLeadId, setActiveDraftLeadId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const handleJoinWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setErrorMessage("Please enter a valid work email.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const res = await fetch("https://www.sohamxyz.com/api/orbent-waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          source: "orbent.tech"
        })
      });

      if (!res.ok) {
        throw new Error(`Waitlist request failed (${res.status})`);
      }

      const data = await res.json().catch(() => null);
      setQueueNumber(data?.position ?? 151);
      setSubmitted(true);
    } catch (err: unknown) {
      console.error("Waitlist error:", err);
      setErrorMessage("Could not reserve spot right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyPitch = (leadId: string, pitch: string) => {
    navigator.clipboard.writeText(pitch);
    setCopiedId(leadId);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const focusHeroInput = () => {
    const input = document.getElementById("waitlist-email-input");
    if (input) {
      input.focus();
      input.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-[#FAF6F3] text-[#2C0703] selection:bg-[#890620] selection:text-white font-['Plus_Jakarta_Sans',sans-serif] antialiased overflow-x-clip">
      
      {/* ─────────────────────────────────────────────────────────────
          1. NAVBAR (Bubbly Mount Animation)
      ───────────────────────────────────────────────────────────── */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 130, damping: 16 }}
        className="w-full pt-7 pb-3 px-6 sm:px-12 lg:px-16"
      >
        <div className="max-w-[1360px] mx-auto flex items-center justify-between">
          
          {/* Logo Group */}
          <motion.div 
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={TACTILE_SPRING}
            className="flex items-center cursor-pointer" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <span className="text-[#2C0703] font-black text-[20px] tracking-[-0.03em]">
              Orbent
            </span>
          </motion.div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-[13.5px] font-medium text-[#736865]">
            <a href="#pillars" className="hover:text-[#2C0703] transition-colors flex items-center gap-1">
              Features <ChevronDown className="w-3 h-3 opacity-60" />
            </a>
            <a href="#pillars" className="hover:text-[#2C0703] transition-colors flex items-center gap-1">
              Platforms <ChevronDown className="w-3 h-3 opacity-60" />
            </a>
            <a href="#roi" className="hover:text-[#2C0703] transition-colors">
              ROI Simulator
            </a>
            <a href="#how-it-works" className="hover:text-[#2C0703] transition-colors">
              How It Works
            </a>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={focusHeroInput}
              className="text-[13.5px] font-medium text-[#736865] hover:text-[#2C0703] transition-colors hidden sm:inline-block cursor-pointer"
            >
              Log in
            </button>
            <motion.button
              type="button"
              onClick={focusHeroInput}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              transition={TACTILE_SPRING}
              className="px-5 py-2.5 rounded-full bg-[#890620] hover:bg-[#700418] text-white text-[13.5px] font-bold tracking-[-0.01em] transition-colors shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              Join Waitlist <span className="text-[14px]">→</span>
            </motion.button>
          </div>

        </div>
      </motion.header>

      <main>
      {/* ─────────────────────────────────────────────────────────────
          2. HERO SECTION (Bubbly Cascading Springs)
      ───────────────────────────────────────────────────────────── */}
      <section className="pt-4 sm:pt-6 pb-14 lg:pb-20 px-6 sm:px-10 lg:px-12 relative">
        
        {/* Bottom-Right Ambient Red Orb (Behind Slanted Dashboard Card) */}
        <AmbientOrb variant="bottomRight" />

        <div className="max-w-[1240px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center relative z-10">

          {/* Left Column (Headline + Subtitle + Direct Email Input - Centered vertically against dashboard card) */}
          <div className="lg:col-span-6 space-y-6 max-w-[560px] min-w-0">
            {/* H1 Headline (Exact typography & cadence from concept with thicker stroke and Burgundy accent on line 3) */}
            <motion.h1 
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 110, damping: 14 }}
              style={{
                WebkitTextStroke: "0.45px currentColor",
              }}
              className="text-[32px] min-[400px]:text-[35px] sm:text-[46px] lg:text-[48px] xl:text-[54px] 2xl:text-[56px] font-black text-[#2C0703] leading-[1.06] sm:leading-[1.04] tracking-[-0.035em]"
            >
              <span className="block sm:whitespace-nowrap">Turn Social</span>
              <span className="block sm:whitespace-nowrap">Conversations Into</span>
              <span className="block sm:whitespace-nowrap text-[#890620]">High-Intent Customers.</span>
            </motion.h1>

            {/* Subtitle (Exact 2-line cadence from concept) */}
            <motion.p 
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 115, damping: 15, delay: 0.1 }}
              className="text-[15px] sm:text-[16.5px] text-[#6E6360] leading-[1.5] font-normal max-w-[550px]"
            >
              <span className="sm:block">AI-powered social listening that monitors Reddit, X, and LinkedIn 24/7</span>{" "}
              <span>to discover active buyers with purchase intent.</span>
            </motion.p>

            {/* Direct Waitlist Input Bar */}
            <motion.div 
              initial={{ opacity: 0, y: 22, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.2 }}
              className="pt-2"
            >
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form 
                    key="waitlist-form"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={BUBBLY_SPRING}
                    onSubmit={handleJoinWaitlist} 
                    className="space-y-3"
                  >
                    <div className="relative flex items-center bg-white rounded-full p-1.5 pl-3.5 sm:pl-4 pr-1.5 border border-[#E2D7CC] shadow-[0_2px_15px_-3px_rgba(43,7,5,0.06)] focus-within:border-[#890620] focus-within:ring-2 focus-within:ring-[#890620]/10 transition-all max-w-[460px]">
                      
                      <div className="w-5 h-5 rounded-full bg-[#E0F2FE] flex items-center justify-center mr-2 sm:mr-2.5 flex-shrink-0">
                        <Globe className="w-3.5 h-3.5 text-[#0284C7]" />
                      </div>

                      <input
                        id="waitlist-email-input"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your work email..."
                        required
                        className="w-full min-w-0 bg-transparent border-0 outline-none text-[#2C0703] placeholder:text-[#A89E9B] text-[13.5px] sm:text-[14px] font-medium pr-2"
                      />

                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.95 }}
                        transition={TACTILE_SPRING}
                        className="flex-shrink-0 px-4 sm:px-5 py-2.5 rounded-full bg-[#890620] hover:bg-[#700418] text-white text-[13px] font-bold tracking-[-0.01em] transition-colors flex items-center gap-1.5 shadow-xs disabled:opacity-75 cursor-pointer whitespace-nowrap"
                      >
                        {isSubmitting ? (
                          <span>Reserving...</span>
                        ) : (
                          <>
                            <span>Join Waitlist</span>
                            <span className="text-[13px]">→</span>
                          </>
                        )}
                      </motion.button>
                    </div>

                    {errorMessage && (
                      <p className="text-xs text-red-600 font-medium pl-2">{errorMessage}</p>
                    )}
                  </motion.form>
                ) : (
                  <motion.div
                    key="waitlist-success"
                    initial={{ opacity: 0, scale: 0.92, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={BUBBLY_SPRING}
                    className="max-w-[460px] bg-white rounded-[20px] p-4 border border-[#EADBCE] shadow-[0_10px_25px_-5px_rgba(43,7,5,0.08)] space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-[#E7F7EE] text-[#1B824B] flex items-center justify-center">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <span className="text-[13px] font-black text-[#2C0703]">You're on the waitlist!</span>
                      </div>
                      <span className="text-[#C8561C] text-[11px] font-black">
                        #{queueNumber} in queue
                      </span>
                    </div>
                    <p className="text-[12px] text-[#736865] leading-relaxed">
                      Thanks for joining — we've added <em>{email}</em> to our early access list and will notify you when access opens up.
                    </p>
                    <button 
                      type="button" 
                      onClick={() => { setSubmitted(false); setEmail(""); }}
                      className="text-[#890620] text-[11px] font-bold hover:underline cursor-pointer"
                    >
                      Enter another email →
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

          </div>

          {/* Right Column: SLANTED DASHBOARD CARD (Frosted Glass + Bubbly Entrance) */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-start lg:pl-2 xl:pl-5">
            <motion.div 
              initial={{ opacity: 0, y: 40, scale: 0.92, rotate: -4 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: -1.8 }}
              transition={{ type: "spring", stiffness: 95, damping: 15, delay: 0.15 }}
              style={{
                transformOrigin: "top right",
                background: "linear-gradient(135deg, rgba(255, 255, 255, 0.76) 0%, rgba(255, 255, 255, 0.42) 48%, rgba(245, 230, 230, 0.36) 75%, rgba(137, 6, 32, 0.14) 100%)",
                backdropFilter: "blur(16px) saturate(150%)",
                WebkitBackdropFilter: "blur(16px) saturate(150%)",
                boxShadow: "0 28px 65px -15px rgba(43, 7, 5, 0.14), 0 8px 24px -5px rgba(137, 6, 32, 0.08), inset 0 2px 1.5px 0 rgba(255, 255, 255, 0.95), inset 0 -1px 1.5px 0 rgba(137, 6, 32, 0.14)",
              }}
              className="w-full max-w-[470px] xl:max-w-[500px] rounded-[26px] p-5 sm:p-5.5 border border-white/85 ring-1 ring-black/[0.04] will-change-[transform,opacity]"
            >
              
              {/* Card Top Header */}
              <div className="flex items-center justify-between pb-3.5 border-b border-white/60">
                <div className="flex items-center gap-2.5">
                  <span className="text-[13.5px] font-black text-[#2C0703] tracking-[-0.01em]">
                    App Dashboard
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <motion.button 
                    type="button" 
                    aria-label="Jump to waitlist"
                    onClick={focusHeroInput} 
                    whileHover={{ scale: 1.15, rotate: 12 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-6 h-6 flex items-center justify-center text-[#D96526] cursor-pointer"
                  >
                    <Bell className="w-3.5 h-3.5" />
                  </motion.button>
                  <div className="w-6 h-6 rounded-md bg-white/80 flex items-center justify-center text-[#2C0703] font-black text-[10px] border border-white/80 shadow-2xs">
                    JD
                  </div>
                </div>
              </div>

              {/* Sub-Header: Incoming social leads */}
              <div className="pt-3.5 pb-3">
                <span className="text-[13.5px] font-black text-[#2C0703]">
                  Incoming social leads
                </span>
              </div>

              {/* The 3 Lead Cards (Staggered Pop-In + Intent Counter) */}
              <div className="space-y-3">
                {DEMO_LEADS.map((lead, idx) => (
                  <motion.div
                    key={lead.id}
                    initial={{ opacity: 0, y: 20, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ y: -2.5, transition: TACTILE_SPRING }}
                    transition={{
                      type: "spring",
                      stiffness: 130,
                      damping: 14,
                      delay: 0.3 + idx * 0.12
                    }}
                    style={{
                      background: "rgba(255, 255, 255, 0.86)",
                      boxShadow: "0 4px 16px -2px rgba(43, 7, 5, 0.04), inset 0 1px 1px 0 rgba(255, 255, 255, 0.95)",
                    }}
                    className="rounded-[16px] border border-white/90 p-3.5 hover:bg-white/95 hover:border-white transition-colors space-y-2.5 will-change-transform"
                  >
                    {/* Lead Card Header */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center flex-wrap gap-x-1.5 gap-y-0.5 min-w-0">
                        <span className={`w-4 h-4 rounded-[4px] ${lead.platformBg} flex items-center justify-center text-white text-[9.5px] font-black shrink-0`}>
                          {lead.platformShort}
                        </span>
                        <span className="text-[11.5px] font-bold text-[#2C0703] whitespace-nowrap">{lead.platform}</span>
                        <span className="text-[11.5px] text-[#2C0703] font-semibold whitespace-nowrap">• {lead.subreddit}</span>
                        <span className="text-[10.5px] text-[#A89E9B] font-normal whitespace-nowrap">{lead.timeAgo}</span>
                      </div>

                      {/* Number counting from 0% -> 98% Intent */}
                      <AnimatedIntentBadge target={lead.intent} delay={0.4 + idx * 0.12} />
                    </div>

                    {/* Post Excerpt */}
                    <p className="text-[12.5px] text-[#2C0703] font-semibold leading-snug">
                      "{lead.quote}"
                    </p>

                    {/* Lead Card Footer */}
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10.5px] text-[#9E948E] font-medium">
                        {lead.target}
                      </span>
                      <motion.button
                        type="button"
                        onClick={() => setActiveDraftLeadId(activeDraftLeadId === lead.id ? null : lead.id)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.94 }}
                        transition={TACTILE_SPRING}
                        className="px-3 py-1 rounded-[6px] bg-[#890620] hover:bg-[#700418] text-white text-[11px] font-bold transition-colors shadow-2xs cursor-pointer"
                      >
                        Engage
                      </motion.button>
                    </div>

                    {/* Interactive Draft Reveal Drawer */}
                    <AnimatePresence>
                      {activeDraftLeadId === lead.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, scale: 0.96 }}
                          animate={{ opacity: 1, height: "auto", scale: 1 }}
                          exit={{ opacity: 0, height: 0, scale: 0.96 }}
                          transition={{ type: "spring", stiffness: 220, damping: 20 }}
                          className="pt-2 border-t border-white/60 overflow-hidden"
                        >
                          <div 
                            style={{
                              background: "rgba(250, 246, 243, 0.85)",
                              backdropFilter: "blur(10px)",
                              WebkitBackdropFilter: "blur(10px)"
                            }}
                            className="rounded-[10px] p-2.5 border border-white/90 shadow-2xs space-y-1.5"
                          >
                            <div className="flex items-center justify-between text-[10px] text-[#890620] font-bold">
                              <span className="font-bold">Tailored Warm Outreach</span>
                              <motion.button
                                type="button"
                                onClick={() => handleCopyPitch(lead.id, lead.draftPitch)}
                                whileHover={{ scale: 1.06 }}
                                whileTap={{ scale: 0.92 }}
                                className="text-[11px] text-[#2C0703] hover:text-[#890620] font-bold flex items-center gap-1 cursor-pointer"
                              >
                                {copiedId === lead.id ? (
                                  <>
                                    <CheckCheck className="w-3 h-3 text-[#1B824B]" />
                                    <span className="text-[#1B824B]">Copied!</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </motion.button>
                            </div>
                            <p className="text-[11.5px] text-[#2C0703] font-normal leading-relaxed">
                              {lead.draftPitch}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </motion.div>
                ))}
              </div>

            </motion.div>
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. VALUE PILLARS SECTION (Interactive Split Showcase)
      ───────────────────────────────────────────────────────────── */}
      <section id="pillars" className="py-20 relative">
        <AmbientOrb variant="topLeft" />
        <AmbientOrb variant="bottomRight" />

        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Heading + Interactive Editorial Selector */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={BUBBLY_SPRING}
              className="lg:col-span-5 space-y-8"
            >
              <div className="space-y-3">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2C0703] tracking-tight">
                  Built for Digital Agencies
                </h2>
                <p className="text-base text-[#736865] leading-relaxed">
                  Stop scrolling for hours. We capture explicit buying conversations the moment they happen, weed out the free-seekers, and craft non-salesy warm approaches.
                </p>
              </div>

              <div className="space-y-2 border-l-2 border-[#EAE2D9]">
                {PILLARS.map((pillar, idx) => {
                  const isActive = activePillarIdx === idx;
                  const PillarIcon = pillar.icon;
                  return (
                    <button
                      key={pillar.title}
                      type="button"
                      onClick={() => setActivePillarIdx(idx)}
                      className={`w-full text-left pl-5 pr-4 py-3.5 transition-all cursor-pointer relative ${
                        isActive ? "opacity-100" : "opacity-60 hover:opacity-90"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activePillarBar"
                          transition={TACTILE_SPRING}
                          className="absolute -left-[2px] top-2 bottom-2 w-[3px] rounded-full bg-[#890620]"
                        />
                      )}
                      <div className="flex items-center gap-2.5">
                        <PillarIcon className={`w-4 h-4 ${isActive ? "text-[#890620]" : "text-[#736865]"}`} />
                        <span className="text-lg font-bold text-[#2C0703]">{pillar.title}</span>
                      </div>
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={BUBBLY_SPRING}
                            className="text-sm text-[#736865] leading-relaxed mt-2 overflow-hidden"
                          >
                            {pillar.desc}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Right Column: Live Frosted Preview for Active Pillar */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={BUBBLY_SPRING}
              style={{
                background: "rgba(255, 255, 255, 0.82)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                boxShadow: "0 18px 40px -12px rgba(44, 7, 3, 0.08), inset 0 1px 1px 0 rgba(255, 255, 255, 0.95)"
              }}
              className="lg:col-span-7 rounded-[28px] p-7 sm:p-9 border border-white/90"
            >
              <AnimatePresence mode="wait">
                {activePillarIdx === 0 && (
                  <motion.div
                    key="pillar-0"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={TACTILE_SPRING}
                    className="space-y-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#890620]">
                        Live Cross-Platform Stream
                      </span>
                      <span className="text-xs font-semibold text-[#736865]">24/7 Monitoring</span>
                    </div>
                    <div className="space-y-3">
                      {[
                        { tag: "r/SaaS", text: "\"Need a reliable B2B lead-gen agency for our Q2 launch—budget $5k/mo.\"", score: "98 Intent" },
                        { tag: "X · @founder", text: "\"Anyone migrating off Apollo? Deliverability has tanked this month.\"", score: "96 Intent" },
                        { tag: "LinkedIn", text: "\"Evaluating outbound partners who can source warm pipeline.\"", score: "94 Intent" }
                      ].map((row) => (
                        <div key={row.tag} className="rounded-2xl bg-[#FAF6F3] p-4 border border-[#EAE2D9]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="space-y-1">
                            <span className="text-xs font-bold text-[#890620]">{row.tag}</span>
                            <p className="text-sm font-medium text-[#2C0703]">{row.text}</p>
                          </div>
                          <span className="shrink-0 self-start sm:self-center px-3 py-1 rounded-full bg-[#890620] text-white text-xs font-bold">
                            {row.score}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activePillarIdx === 1 && (
                  <motion.div
                    key="pillar-1"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={TACTILE_SPRING}
                    className="space-y-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#890620]">
                        Semantic Commercial Filter
                      </span>
                      <span className="text-xs font-bold text-[#1B824B] bg-[#E7F7EE] px-2.5 py-1 rounded-full">
                        94% Noise Dropped
                      </span>
                    </div>
                    <div className="space-y-4">
                      {[
                        { label: "Active budget & vendor switch signals", pct: 98 },
                        { label: "Decision-maker & founder role match", pct: 92 },
                        { label: "Job seekers, students & self-promo filtered", pct: 96 }
                      ].map((bar) => (
                        <div key={bar.label} className="space-y-1.5">
                          <div className="flex justify-between text-xs font-bold text-[#2C0703]">
                            <span>{bar.label}</span>
                            <span className="text-[#890620]">{bar.pct}%</span>
                          </div>
                          <div className="h-2.5 rounded-full bg-[#FAF6F3] overflow-hidden">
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
                  </motion.div>
                )}

                {activePillarIdx === 2 && (
                  <motion.div
                    key="pillar-2"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={TACTILE_SPRING}
                    className="space-y-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#890620]">
                        Warm Peer Entry Angle
                      </span>
                      <span className="text-xs font-semibold text-[#736865]">Zero Cold Templates</span>
                    </div>
                    <div className="rounded-2xl bg-[#FAF6F3] p-5 border border-[#EAE2D9] space-y-3">
                      <div className="text-xs font-bold text-[#736865]">Prospect Context</div>
                      <p className="text-sm font-semibold text-[#2C0703]">
                        &ldquo;Looking for an automated B2B customer acquisition tool on Reddit with custom intent scoring.&rdquo;
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white p-5 border border-[#890620]/20 space-y-2">
                      <div className="text-xs font-bold text-[#890620]">Orbent Drafted Peer Reply</div>
                      <p className="text-sm text-[#2C0703] leading-relaxed">
                        &ldquo;Hey! Saw your note looking for custom intent scoring on Reddit. Most tools just do noisy keyword matching—we built an engine that scores actual purchase urgency before pinging Slack. Happy to share a quick 2-min teardown.&rdquo;
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. AGENCY CLIENT REVENUE SIMULATOR (Translucent Frosted Glass + Animated Sliders & Numbers)
      ───────────────────────────────────────────────────────────── */}
      <RoiSimulator onJoinClick={focusHeroInput} />

      {/* ─────────────────────────────────────────────────────────────
          5. HOW IT WORKS (Interactive Pipeline Timeline)
      ───────────────────────────────────────────────────────────── */}
      <section id="how-it-works" className="py-20 relative">
        <AmbientOrb variant="topLeft" />
        <AmbientOrb variant="bottomRight" />

        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={BUBBLY_SPRING}
            className="max-w-2xl space-y-3 mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2C0703] tracking-tight">
              How It Works
            </h2>
            <p className="text-base sm:text-lg text-[#736865] leading-relaxed">
              From unprompted social conversation to qualified discovery dialogue in under 15 minutes.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={BUBBLY_SPRING}
            style={{
              background: "rgba(255, 255, 255, 0.82)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              boxShadow: "0 18px 40px -12px rgba(44, 7, 3, 0.08), inset 0 1px 1px 0 rgba(255, 255, 255, 0.95)"
            }}
            className="rounded-[28px] p-6 sm:p-10 border border-white/90"
          >
            {/* Interactive Step Tabs */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 border-b border-[#EAE2D9] pb-6">
              {STEPS.map((step, idx) => {
                const isActive = activeStepIdx === idx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`flex-1 text-left px-5 py-4 rounded-2xl transition-all cursor-pointer relative ${
                      isActive
                        ? "bg-[#FAF6F3] text-[#2C0703]"
                        : "hover:bg-[#FAF6F3]/60 text-[#736865]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs font-black tracking-wider ${isActive ? "text-[#890620]" : "text-[#A89E9B]"}`}>
                        STEP {step.num}
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="howItWorksDot"
                          transition={TACTILE_SPRING}
                          className="w-2 h-2 rounded-full bg-[#890620]"
                        />
                      )}
                    </div>
                    <div className="text-lg font-bold text-[#2C0703] mt-1">
                      {step.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Step Detail */}
            <AnimatePresence mode="wait">
              <motion.div
                key={STEPS[activeStepIdx].num}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={TACTILE_SPRING}
                className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-7 space-y-3">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#2C0703]">
                    {STEPS[activeStepIdx].title}
                  </div>
                  <p className="text-base text-[#736865] leading-relaxed max-w-2xl">
                    {STEPS[activeStepIdx].desc}
                  </p>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-[#FAF6F3] p-5 border border-[#EAE2D9] flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#890620]">
                      {activeStepIdx === 0 && "Detection Latency"}
                      {activeStepIdx === 1 && "Noise Filtered"}
                      {activeStepIdx === 2 && "Reply Control"}
                    </div>
                    <div className="text-2xl font-black text-[#2C0703] mt-1">
                      {activeStepIdx === 0 && "Under 60s"}
                      {activeStepIdx === 1 && "94% Auto-Excluded"}
                      {activeStepIdx === 2 && "100% Human Approved"}
                    </div>
                  </div>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    transition={TACTILE_SPRING}
                    onClick={() => setActiveStepIdx((activeStepIdx + 1) % STEPS.length)}
                    className="shrink-0 px-4 py-2.5 rounded-full bg-[#890620] text-white text-xs font-bold cursor-pointer"
                  >
                    Next step →
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
      </main>

      {/* ─────────────────────────────────────────────────────────────
          6. CLEAN FOOTER (Smooth Spring Fade)
      ───────────────────────────────────────────────────────────── */}
      <motion.footer 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: "spring", stiffness: 100, damping: 16 }}
        className="py-12 relative z-10 border-t border-[#EAE2D9]/60 text-xs text-[#736865]"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="font-bold text-[#2C0703] text-sm">Orbent</span>
            <span className="text-[11px] text-[#A89E9B] ml-2">
              © {new Date().getFullYear()} · Built by{" "}
              <a href="https://www.sohamxyz.com/" rel="author" className="underline hover:text-[#2C0703]">
                Soham Mitra
              </a>{" "}
              &amp;{" "}
              <a
                href="https://www.linkedin.com/in/parth-belwal-6b8124427/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#2C0703]"
              >
                Parth Belwal
              </a>
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a href="/privacy" className="hover:text-[#2C0703] transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-[#2C0703] transition-colors">Terms of Service</a>
            <a href="mailto:support@orbent.tech" className="hover:text-[#2C0703] transition-colors">Contact Team</a>
          </div>
        </div>
      </motion.footer>

    </div>
    </MotionConfig>
  );
}
