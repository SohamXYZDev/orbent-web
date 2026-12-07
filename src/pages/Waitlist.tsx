import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView, animate } from "framer-motion";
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
    platformBg: "bg-[#FF4500]",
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
    platformBg: "bg-[#1D9BF0]",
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

// Silky smooth physical easing (gentle start, buoyant glide, soft settle)
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// Reusable Animated Number Badge for Intent Scoring (Smooth 60fps RAF without React re-render overhead)
function AnimatedIntentBadge({ target = 98, delay = 0.35 }: { target?: number; delay?: number }) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.5 });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    let rafId: number;
    let startTime: number | null = null;
    const duration = 1600; // 1.6s smooth glide

    const timer = setTimeout(() => {
      function tick(now: number) {
        if (!startTime) startTime = now;
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const ease = easeInOutCubic(progress);
        const val = Math.round(target * ease);

        if (spanRef.current) {
          spanRef.current.textContent = `${val}% Intent`;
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
      className="flex items-center gap-1 text-[#C8561C] text-[11px] font-black tabular-nums whitespace-nowrap shrink-0"
    >
      <Zap className="w-3 h-3 fill-[#C8561C]" />
      <span ref={spanRef}>0% Intent</span>
    </motion.span>
  );
}

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [queueNumber, setQueueNumber] = useState<number>(151);
  const [errorMessage, setErrorMessage] = useState("");
  const [activeDraftLeadId, setActiveDraftLeadId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Agency ROI Calculator State (Optimized with direct-DOM RAF for 60fps locked performance on low-end dual-core hardware)
  const [dealSize, setDealSize] = useState<number>(4500);
  const [targetClients, setTargetClients] = useState<number>(3);
  const [displayPipeline, setDisplayPipeline] = useState<number>(13500);
  const [isIntroComplete, setIsIntroComplete] = useState<boolean>(false);

  const roiRef = useRef<HTMLDivElement>(null);
  const isRoiInView = useInView(roiRef, { once: true, amount: "some" });
  const hasAnimatedRoi = useRef(false);
  const isUserInteracting = useRef(false);
  const rafIdRef = useRef<number | null>(null);

  // Direct DOM refs to avoid 60fps React re-renders of the whole page
  const dealInputRef = useRef<HTMLInputElement>(null);
  const clientInputRef = useRef<HTMLInputElement>(null);
  const dealBadgeRef = useRef<HTMLSpanElement>(null);
  const clientBadgeRef = useRef<HTMLSpanElement>(null);
  const pipelineValRef = useRef<HTMLSpanElement>(null);

  const stopAutomatedAnimation = () => {
    isUserInteracting.current = true;
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    setIsIntroComplete(true);
  };

  const triggerRoiAnimation = () => {
    if (hasAnimatedRoi.current || isUserInteracting.current) return;
    hasAnimatedRoi.current = true;

    const DURATION = 1900; // 1.9s buttery smooth glide
    let startTime: number | null = null;

    function tick(now: number) {
      if (isUserInteracting.current) return;
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / DURATION);
      const ease = easeInOutCubic(progress);

      const curDeal = Math.round(4500 * ease);
      const curClients = Math.round(3 * ease);
      const curPipeline = Math.round(13500 * ease);

      const floatDeal = 4500 * ease;
      const floatClients = 3 * ease;

      const dealPct = Math.min(100, Math.max(0, (floatDeal / 15000) * 100));
      const clientPct = Math.min(100, Math.max(0, (floatClients / 15) * 100));

      if (dealInputRef.current) {
        dealInputRef.current.value = floatDeal.toFixed(2);
        dealInputRef.current.style.background = `linear-gradient(to right, #890620 0%, #890620 ${dealPct}%, rgba(44, 7, 3, 0.08) ${dealPct}%, rgba(44, 7, 3, 0.08) 100%)`;
      }
      if (dealBadgeRef.current) {
        dealBadgeRef.current.textContent = `$${curDeal.toLocaleString()}`;
      }

      if (clientInputRef.current) {
        clientInputRef.current.value = floatClients.toFixed(2);
        clientInputRef.current.style.background = `linear-gradient(to right, #890620 0%, #890620 ${clientPct}%, rgba(44, 7, 3, 0.08) ${clientPct}%, rgba(44, 7, 3, 0.08) 100%)`;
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
        setDealSize(4500);
        setTargetClients(3);
        setDisplayPipeline(13500);
        setIsIntroComplete(true);
      }
    }

    rafIdRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (isRoiInView && !hasAnimatedRoi.current) {
      triggerRoiAnimation();
    }
  }, [isRoiInView]);

  const handleDealSizeChange = (val: number) => {
    stopAutomatedAnimation();
    const nextDeal = Math.max(500, Math.round(val / 100) * 100);
    setDealSize(nextDeal);
    const clients = clientInputRef.current ? Math.max(1, Math.round(Number(clientInputRef.current.value))) : targetClients;
    const nextPipeline = nextDeal * clients;
    setDisplayPipeline(nextPipeline);
    if (dealBadgeRef.current) dealBadgeRef.current.textContent = `$${nextDeal.toLocaleString()}`;
    if (pipelineValRef.current) pipelineValRef.current.textContent = `$${nextPipeline.toLocaleString()}`;
  };

  const handleTargetClientsChange = (val: number) => {
    stopAutomatedAnimation();
    const nextClients = Math.max(1, Math.round(val));
    setTargetClients(nextClients);
    const deal = dealInputRef.current ? Math.max(500, Math.round(Number(dealInputRef.current.value))) : dealSize;
    const nextPipeline = deal * nextClients;
    setDisplayPipeline(nextPipeline);
    if (clientBadgeRef.current) clientBadgeRef.current.textContent = `${nextClients} ${nextClients === 1 ? "client" : "clients"}`;
    if (pipelineValRef.current) pipelineValRef.current.textContent = `$${nextPipeline.toLocaleString()}`;
  };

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

  // Dynamic slider track fill percentages
  const dealPercent = Math.min(100, Math.max(0, (dealSize / 15000) * 100));
  const clientPercent = Math.min(100, Math.max(0, (targetClients / 15) * 100));

  return (
    <div className="min-h-screen bg-[#FAF6F3] text-[#2C0703] selection:bg-[#890620] selection:text-white font-['Plus_Jakarta_Sans',sans-serif] antialiased overflow-x-hidden">
      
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

      {/* ─────────────────────────────────────────────────────────────
          2. HERO SECTION (Bubbly Cascading Springs)
      ───────────────────────────────────────────────────────────── */}
      <section className="pt-4 sm:pt-6 pb-14 lg:pb-20 px-6 sm:px-10 lg:px-12 relative overflow-hidden">
        
        {/* Bottom-Right Ambient Red Orb (Behind Slanted Dashboard Card) */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1], x: [0, -18, 0], y: [0, 14, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          style={{
            background: "radial-gradient(circle, rgba(137, 6, 32, 0.34) 0%, rgba(182, 70, 95, 0.18) 42%, rgba(218, 159, 147, 0.09) 65%, transparent 85%)",
            filter: "blur(100px)",
            WebkitFilter: "blur(100px)"
          }}
          className="absolute -bottom-8 right-2 sm:right-6 lg:right-12 w-[520px] h-[420px] rounded-full pointer-events-none" 
        />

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
                background: "linear-gradient(135deg, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0.36) 48%, rgba(245, 230, 230, 0.32) 75%, rgba(137, 6, 32, 0.14) 100%)",
                backdropFilter: "blur(26px) saturate(180%)",
                WebkitBackdropFilter: "blur(26px) saturate(180%)",
                boxShadow: "0 28px 65px -15px rgba(43, 7, 5, 0.14), 0 8px 24px -5px rgba(137, 6, 32, 0.08), inset 0 2px 1.5px 0 rgba(255, 255, 255, 0.95), inset 0 -1px 1.5px 0 rgba(137, 6, 32, 0.14)",
                WebkitBackfaceVisibility: "hidden",
                backfaceVisibility: "hidden",
                transform: "translateZ(0)"
              }}
              className="w-full max-w-[470px] xl:max-w-[500px] rounded-[26px] p-5 sm:p-5.5 border border-white/85 ring-1 ring-black/[0.04]"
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
                    onClick={focusHeroInput} 
                    whileHover={{ scale: 1.15, rotate: 12 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-6 h-6 flex items-center justify-center text-[#D96526] cursor-pointer"
                  >
                    <Bell className="w-3.5 h-3.5" />
                  </motion.button>
                  <div className="w-6 h-6 rounded-md bg-white/70 backdrop-blur-sm flex items-center justify-center text-[#2C0703] font-black text-[10px] border border-white/80 shadow-2xs">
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
                      background: "rgba(255, 255, 255, 0.82)",
                      boxShadow: "0 4px 16px -2px rgba(43, 7, 5, 0.04), inset 0 1px 1px 0 rgba(255, 255, 255, 0.95)",
                      WebkitBackfaceVisibility: "hidden",
                      backfaceVisibility: "hidden"
                    }}
                    className="rounded-[16px] border border-white/90 p-3.5 hover:bg-white/95 hover:border-white transition-colors space-y-2.5"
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
          3. VALUE PILLARS SECTION (Bubbly Scroll-In Stagger)
      ───────────────────────────────────────────────────────────── */}
      <section id="pillars" className="py-20 bg-[#FAF6F3] border-y border-[#EFE8E1] relative overflow-hidden">
        
        {/* Top-Left Ambient Red Orb */}
        <motion.div 
          animate={{ scale: [1, 1.08, 1], x: [0, 15, 0], y: [0, -12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background: "radial-gradient(circle, rgba(137, 6, 32, 0.30) 0%, rgba(182, 70, 95, 0.16) 42%, rgba(218, 159, 147, 0.08) 65%, transparent 85%)",
            filter: "blur(95px)",
            WebkitFilter: "blur(95px)"
          }}
          className="absolute top-2 left-2 sm:left-6 lg:left-12 w-[460px] h-[380px] rounded-full pointer-events-none" 
        />

        {/* Bottom-Right Ambient Red Orb */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1], x: [0, -18, 0], y: [0, 14, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          style={{
            background: "radial-gradient(circle, rgba(137, 6, 32, 0.34) 0%, rgba(182, 70, 95, 0.18) 42%, rgba(218, 159, 147, 0.09) 65%, transparent 85%)",
            filter: "blur(100px)",
            WebkitFilter: "blur(100px)"
          }}
          className="absolute -bottom-8 right-2 sm:right-6 lg:right-12 w-[520px] h-[420px] rounded-full pointer-events-none" 
        />

        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
          
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ type: "spring", stiffness: 110, damping: 16 }}
            className="max-w-3xl mx-auto text-center space-y-3 mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2C0703] tracking-tight">
              Built for Digital Agencies
            </h2>
            <p className="text-base sm:text-lg text-[#736865] leading-relaxed">
              Stop scrolling for hours. We capture explicit buying conversations the moment they happen, weed out the free-seekers, and craft non-salesy warm approaches.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 45, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: "spring",
                  stiffness: 115,
                  damping: 14,
                  delay: idx * 0.12
                }}
                whileHover={{
                  y: -6,
                  scale: 1.025,
                  boxShadow: "0 20px 40px -15px rgba(44, 7, 3, 0.08)",
                  borderColor: "rgba(255, 255, 255, 1)",
                  transition: TACTILE_SPRING
                }}
                style={{
                  background: "rgba(255, 255, 255, 0.72)",
                  backdropFilter: "blur(14px)",
                  WebkitBackdropFilter: "blur(14px)",
                  boxShadow: "0 10px 30px -10px rgba(44, 7, 3, 0.05), inset 0 1px 1px 0 rgba(255, 255, 255, 0.95)"
                }}
                className="rounded-[24px] p-8 border border-white/85 space-y-4 transition-all cursor-default"
              >
                <motion.div 
                  whileHover={{ scale: 1.15, rotate: [-4, 4, -2, 0] }}
                  transition={{ duration: 0.35 }}
                  className="w-12 h-12 rounded-[14px] bg-white border border-[#EAE2D9] flex items-center justify-center text-[#890620] shadow-2xs"
                >
                  <pillar.icon className="w-6 h-6 stroke-[1.75]" />
                </motion.div>
                <h3 className="text-xl font-bold text-[#2C0703]">{pillar.title}</h3>
                <p className="text-sm text-[#736865] leading-relaxed">
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. AGENCY CLIENT REVENUE SIMULATOR (Translucent Frosted Glass + Animated Sliders & Numbers)
      ───────────────────────────────────────────────────────────── */}
      <section id="roi" ref={roiRef} className="py-24 bg-[#FAF6F3] relative overflow-hidden">
        
        {/* Top-Left Ambient Red Orb */}
        <motion.div 
          animate={{ scale: [1, 1.08, 1], x: [0, 15, 0], y: [0, -12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background: "radial-gradient(circle, rgba(137, 6, 32, 0.30) 0%, rgba(182, 70, 95, 0.16) 42%, rgba(218, 159, 147, 0.08) 65%, transparent 85%)",
            filter: "blur(95px)",
            WebkitFilter: "blur(95px)"
          }}
          className="absolute top-2 left-2 sm:left-6 lg:left-12 w-[460px] h-[380px] rounded-full pointer-events-none" 
        />

        <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
          
          {/* Frosted Glass Card (Bubbly Scroll Pop-In) */}
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            onViewportEnter={triggerRoiAnimation}
            transition={{ type: "spring", stiffness: 95, damping: 15 }}
            style={{
              background: "linear-gradient(135deg, rgba(255, 255, 255, 0.65) 0%, rgba(255, 255, 255, 0.28) 48%, rgba(245, 230, 230, 0.32) 75%, rgba(137, 6, 32, 0.16) 100%)",
              backdropFilter: "blur(28px) saturate(180%)",
              WebkitBackdropFilter: "blur(28px) saturate(180%)",
              boxShadow: "0 30px 70px -15px rgba(43, 7, 5, 0.14), 0 10px 25px -5px rgba(137, 6, 32, 0.08), inset 0 2px 1.5px 0 rgba(255, 255, 255, 0.95), inset 0 -1.5px 2px 0 rgba(137, 6, 32, 0.18)"
            }}
            className="rounded-[32px] p-8 sm:p-12 border border-white/80 ring-1 ring-black/[0.04] space-y-9 transition-all duration-300"
          >
            
            <div className="text-center space-y-2.5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2C0703] tracking-tight">
                Agency Client Revenue Simulator
              </h2>
              <p className="text-sm sm:text-base text-[#4A3E3B] max-w-xl mx-auto font-medium">
                See what capturing just 2–3 high-intent social conversations per month does for your bottom line.
              </p>
            </div>

            {/* Sliders Container (Animates from 0 to target values on view) */}
            <div className="space-y-7 pt-2">
              
              {/* Slider 1: Deal Value */}
              <div className="space-y-2.5">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-[#2C0703]">Average Client Deal Value:</span>
                  <span 
                    ref={dealBadgeRef}
                    className="text-[#890620] text-base font-bold bg-white/85 px-4 py-1 rounded-full border border-white shadow-2xs backdrop-blur-md tabular-nums inline-block"
                  >
                    ${dealSize.toLocaleString()}
                  </span>
                </div>
                <input 
                  ref={dealInputRef}
                  type="range"
                  min={0}
                  max={15000}
                  step={isIntroComplete ? 100 : "any"}
                  defaultValue={0}
                  value={isIntroComplete ? dealSize : undefined}
                  onChange={(e) => handleDealSizeChange(Number(e.target.value))}
                  onPointerDown={stopAutomatedAnimation}
                  onTouchStart={stopAutomatedAnimation}
                  style={{
                    background: isIntroComplete
                      ? `linear-gradient(to right, #890620 0%, #890620 ${dealPercent}%, rgba(44, 7, 3, 0.08) ${dealPercent}%, rgba(44, 7, 3, 0.08) 100%)`
                      : `linear-gradient(to right, #890620 0%, #890620 0%, rgba(44, 7, 3, 0.08) 0%, rgba(44, 7, 3, 0.08) 100%)`
                  }}
                  className="w-full accent-[#890620] cursor-pointer h-2.5 rounded-lg border border-white/60 shadow-inner backdrop-blur-sm transition-all"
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
                    className="text-[#890620] text-base font-bold bg-white/85 px-4 py-1 rounded-full border border-white shadow-2xs backdrop-blur-md tabular-nums inline-block"
                  >
                    {targetClients} {targetClients === 1 ? "client" : "clients"}
                  </span>
                </div>
                <input 
                  ref={clientInputRef}
                  type="range"
                  min={0}
                  max={15}
                  step={isIntroComplete ? 1 : "any"}
                  defaultValue={0}
                  value={isIntroComplete ? targetClients : undefined}
                  onChange={(e) => handleTargetClientsChange(Number(e.target.value))}
                  onPointerDown={stopAutomatedAnimation}
                  onTouchStart={stopAutomatedAnimation}
                  style={{
                    background: isIntroComplete
                      ? `linear-gradient(to right, #890620 0%, #890620 ${clientPercent}%, rgba(44, 7, 3, 0.08) ${clientPercent}%, rgba(44, 7, 3, 0.08) 100%)`
                      : `linear-gradient(to right, #890620 0%, #890620 0%, rgba(44, 7, 3, 0.08) 0%, rgba(44, 7, 3, 0.08) 100%)`
                  }}
                  className="w-full accent-[#890620] cursor-pointer h-2.5 rounded-lg border border-white/60 shadow-inner backdrop-blur-sm transition-all"
                />
                <div className="flex justify-between text-[12px] text-[#5A4D4A] font-medium">
                  <span>1 client</span>
                  <span>8 clients</span>
                  <span>15 clients</span>
                </div>
              </div>
            </div>

            {/* Frosted Result Output Card (Live Number Count-Up from $0 -> $13,500) */}
            <motion.div 
              initial={{ opacity: 0, y: 25, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ type: "spring", stiffness: 110, damping: 15, delay: 0.2 }}
              style={{
                background: "linear-gradient(135deg, rgba(255, 255, 255, 0.75) 0%, rgba(255, 255, 255, 0.40) 55%, rgba(137, 6, 32, 0.10) 100%)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                boxShadow: "0 15px 35px -5px rgba(43, 7, 5, 0.08), inset 0 1.5px 1px 0 rgba(255, 255, 255, 0.95), inset 0 -1px 1px 0 rgba(137, 6, 32, 0.12)"
              }}
              className="rounded-[24px] p-6 sm:p-7 border border-white/90 ring-1 ring-black/[0.03] flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left"
            >
              <div>
                <span className="text-xs text-[#5A4D4A] font-semibold uppercase tracking-wider">
                  Projected New Monthly Pipeline
                </span>
                <div className="text-3xl sm:text-4xl font-black text-[#2C0703] pt-1 tabular-nums">
                  <span ref={pipelineValRef}>${displayPipeline.toLocaleString()}</span> <span className="text-xs font-normal text-[#5A4D4A]">/ month</span>
                </div>
              </div>

              <motion.button
                type="button"
                onClick={focusHeroInput}
                whileHover={{ scale: 1.04, boxShadow: "0 8px 24px -4px rgba(137, 6, 32, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                transition={TACTILE_SPRING}
                className="px-7 py-3.5 rounded-full bg-[#890620] hover:bg-[#700418] text-white text-sm font-bold tracking-[-0.01em] transition-colors shadow-sm cursor-pointer"
              >
                Join Waitlist →
              </motion.button>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. HOW IT WORKS (Bubbly Stagger + Spring Pop Numbers)
      ───────────────────────────────────────────────────────────── */}
      <section id="how-it-works" className="py-20 bg-[#FAF6F3] border-t border-[#EFE8E1] relative overflow-hidden">
        
        {/* Top-Left Ambient Red Orb */}
        <motion.div 
          animate={{ scale: [1, 1.08, 1], x: [0, 15, 0], y: [0, -12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background: "radial-gradient(circle, rgba(137, 6, 32, 0.30) 0%, rgba(182, 70, 95, 0.16) 42%, rgba(218, 159, 147, 0.08) 65%, transparent 85%)",
            filter: "blur(95px)",
            WebkitFilter: "blur(95px)"
          }}
          className="absolute top-2 left-2 sm:left-6 lg:left-12 w-[460px] h-[380px] rounded-full pointer-events-none" 
        />

        {/* Bottom-Right Ambient Red Orb */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1], x: [0, -18, 0], y: [0, 14, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          style={{
            background: "radial-gradient(circle, rgba(137, 6, 32, 0.34) 0%, rgba(182, 70, 95, 0.18) 42%, rgba(218, 159, 147, 0.09) 65%, transparent 85%)",
            filter: "blur(100px)",
            WebkitFilter: "blur(100px)"
          }}
          className="absolute -bottom-8 right-2 sm:right-6 lg:right-12 w-[520px] h-[420px] rounded-full pointer-events-none" 
        />

        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
          
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ type: "spring", stiffness: 110, damping: 16 }}
            className="max-w-3xl mx-auto text-center space-y-3 mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2C0703] tracking-tight">
              How It Works
            </h2>
            <p className="text-base sm:text-lg text-[#736865] leading-relaxed">
              From unprompted social conversation to qualified discovery dialogue in under 15 minutes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 45, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: "spring",
                  stiffness: 115,
                  damping: 14,
                  delay: idx * 0.12
                }}
                whileHover={{
                  y: -6,
                  scale: 1.025,
                  boxShadow: "0 20px 40px -15px rgba(44, 7, 3, 0.08)",
                  borderColor: "rgba(255, 255, 255, 1)",
                  transition: TACTILE_SPRING
                }}
                style={{
                  background: "rgba(255, 255, 255, 0.72)",
                  backdropFilter: "blur(14px)",
                  WebkitBackdropFilter: "blur(14px)",
                  boxShadow: "0 10px 30px -10px rgba(44, 7, 3, 0.05), inset 0 1px 1px 0 rgba(255, 255, 255, 0.95)"
                }}
                className="rounded-[24px] p-8 border border-white/85 space-y-4 transition-all cursor-default"
              >
                <motion.span 
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 0.35 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ type: "spring", stiffness: 160, damping: 11, delay: 0.1 + idx * 0.12 }}
                  className="text-3xl font-black text-[#890620] block select-none"
                >
                  {step.num}
                </motion.span>
                <h3 className="text-xl font-bold text-[#2C0703]">{step.title}</h3>
                <p className="text-sm text-[#736865] leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. CLEAN FOOTER (Smooth Spring Fade)
      ───────────────────────────────────────────────────────────── */}
      <motion.footer 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: "spring", stiffness: 100, damping: 16 }}
        className="py-12 bg-[#FAF6F3] border-t border-[#EAE2D9] text-xs text-[#736865]"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="font-bold text-[#2C0703] text-sm">Orbent</span>
            <span className="text-[11px] text-[#A89E9B] ml-2">© {new Date().getFullYear()} All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="/privacy" className="hover:text-[#2C0703] transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-[#2C0703] transition-colors">Terms of Service</a>
            <a href="mailto:support@orbent.tech" className="hover:text-[#2C0703] transition-colors">Contact Team</a>
          </div>
        </div>
      </motion.footer>

    </div>
  );
}
