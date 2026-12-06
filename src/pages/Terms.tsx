import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

export default function Terms() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const link = document.createElement("link");
    link.rel = "canonical";
    link.href = "https://orbent.tech/terms";
    document.head.appendChild(link);

    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF6F3] text-[#2C0703] selection:bg-[#890620] selection:text-white font-['Plus_Jakarta_Sans',sans-serif] antialiased flex flex-col">
      <header className="w-full pt-7 pb-4 px-8 sm:px-12 lg:px-16 border-b border-[#EAE2D9] bg-[#FAF6F3]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-[1100px] mx-auto flex items-center justify-between">
          <Link
            to="/"
            className="text-[#2C0703] font-black text-[20px] tracking-[-0.03em] hover:opacity-80 transition-opacity"
          >
            Orbent
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E2D7CC] text-[#2C0703] hover:border-[#890620] hover:text-[#890620] text-[13px] font-bold transition-colors shadow-2xs"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-3xl mx-auto w-full px-6 sm:px-10 py-14 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 110, damping: 16 }}
          className="bg-white/80 backdrop-blur-md rounded-[28px] p-8 sm:p-12 border border-[#EAE2D9] shadow-[0_20px_50px_-15px_rgba(44,7,3,0.06)] space-y-8"
        >
          <div className="space-y-2 border-b border-[#EAE2D9] pb-6">
            <h1 className="text-3xl sm:text-4xl font-black text-[#2C0703] tracking-tight">
              Terms of Service
            </h1>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#890620]">
              Last Updated: December 2026
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#2C0703]">
              1. Acceptance of Terms
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5A4D4A] leading-relaxed">
              By accessing or using Orbent ({" "}
              <a
                href="https://orbent.tech"
                className="text-[#890620] font-semibold hover:underline"
              >
                https://orbent.tech
              </a>
              , the "Service"), you agree to be bound by these Terms of Service.
              If you do not agree, you must not use the Service. You must be at
              least 18 years old to use Orbent.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#2C0703]">
              2. Description of Service
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5A4D4A] leading-relaxed">
              Orbent is a social listening and commercial intent intelligence
              platform that helps agencies and B2B teams discover high-intent
              conversations across public social channels. We may modify,
              suspend, or discontinue any part of the Service at any time.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#2C0703]">
              3. Waitlist & Early Access
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5A4D4A] leading-relaxed">
              Joining the waitlist reserves consideration for upcoming cohort
              onboarding and does not guarantee immediate access. You agree to
              provide accurate contact information and notify us of any
              unauthorized use of your credentials once admitted.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#2C0703]">
              4. Acceptable Use
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5A4D4A] leading-relaxed">
              You agree not to:
            </p>
            <ul className="list-disc pl-5 text-sm sm:text-[15px] text-[#5A4D4A] leading-relaxed space-y-2">
              <li>Use the Service for unlawful purposes or automated spam.</li>
              <li>
                Attempt to reverse engineer, scrape, copy, or resell the
                Service.
              </li>
              <li>Interfere with platform security or rate limits.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#2C0703]">
              5. Intellectual Property
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5A4D4A] leading-relaxed">
              All content, branding, software, and interface designs on{" "}
              <a
                href="https://orbent.tech"
                className="text-[#890620] font-semibold hover:underline"
              >
                orbent.tech
              </a>{" "}
              are owned by Orbent. You may not reproduce, distribute, modify, or
              create derivative works without written permission.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#2C0703]">
              6. Disclaimer of Warranties & Limitation of Liability
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5A4D4A] leading-relaxed">
              The Service is provided "as is" and "as available" without
              warranties of any kind. We do not guarantee specific lead volumes,
              revenue outcomes, or uninterrupted availability. To the maximum
              extent permitted by law, Orbent shall not be liable for indirect,
              incidental, or consequential damages, lost profits, or lost data.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#2C0703]">
              7. Changes & Contact
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5A4D4A] leading-relaxed">
              We may update these Terms from time to time. Continued use of the
              Service constitutes acceptance of updated Terms. For questions,
              contact{" "}
              <a
                href="mailto:support@orbent.tech"
                className="text-[#890620] font-semibold hover:underline"
              >
                support@orbent.tech
              </a>
              .
            </p>
          </section>
        </motion.div>
      </main>

      <footer className="py-10 bg-[#FAF6F3] border-t border-[#EAE2D9] text-xs text-[#736865]">
        <div className="max-w-[1100px] mx-auto px-6 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="font-bold text-[#2C0703] text-sm">Orbent</span>
            <span className="text-[11px] text-[#A89E9B]">
              © {new Date().getFullYear()} All rights reserved.
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link
              to="/privacy"
              className="hover:text-[#2C0703] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-[#890620] font-semibold">
              Terms of Service
            </Link>
            <a
              href="mailto:support@orbent.tech"
              className="hover:text-[#2C0703] transition-colors"
            >
              Contact Team
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
