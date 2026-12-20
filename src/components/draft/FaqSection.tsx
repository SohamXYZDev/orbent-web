import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Can Orbent get my LinkedIn account banned?",
    a: "No. Everything runs 100% read-only—you never connect LinkedIn cookies or send automated bot DMs.",
  },
  {
    q: "How is this different from basic keyword alerts?",
    a: "Keyword tools flood you with job seekers and self-promotion. Our buyer gatekeeper filters ~90% of noise before you see a lead.",
  },
  {
    q: "How do I receive leads?",
    a: "Direct Slack alerts or a clean Google Sheet with post URL, buyer quote, score, and a ready-to-send opener.",
  },
  {
    q: "Can we test lead quality before paying?",
    a: "Yes. Join the waitlist and we will pull 5 live buyer threads matching your agency ICP first.",
  },
];

const SPRING = { type: "spring" as const, stiffness: 360, damping: 28 };

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="draft-section" style={{ paddingTop: 24 }}>
      <div className="draft-wrap">
        <h2 className="draft-h2">Quick answers</h2>
        <div className="faq-list">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <span>{item.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={SPRING}
                    style={{ display: "inline-flex", flexShrink: 0 }}
                  >
                    <ChevronDown size={18} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={SPRING}
                      style={{ overflow: "hidden" }}
                    >
                      <p className="faq-body">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
