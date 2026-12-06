import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

export default function Privacy() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const link = document.createElement("link");
    link.rel = "canonical";
    link.href = "https://orbent.tech/privacy";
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
              Privacy Policy
            </h1>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#890620]">
              Last Updated: December 2026
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#2C0703]">
              1. Information We Collect
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5A4D4A] leading-relaxed">
              We collect information you provide directly to us when you join
              the Orbent waitlist, request early access, or contact our team at{" "}
              <a
                href="https://orbent.tech"
                className="text-[#890620] font-semibold hover:underline"
              >
                https://orbent.tech
              </a>
              . This typically includes your work email address and optional
              details about your business or agency services.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#2C0703]">
              2. How We Use Your Information
            </h2>
            <ul className="list-disc pl-5 text-sm sm:text-[15px] text-[#5A4D4A] leading-relaxed space-y-2">
              <li>To provide, maintain, and improve Orbent services.</li>
              <li>To manage your waitlist queue position and cohort onboarding.</li>
              <li>
                To send technical notices, product updates, and support messages.
              </li>
              <li>To respond to your questions and feedback.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#2C0703]">
              3. Data Storage & Security
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5A4D4A] leading-relaxed">
              We use Supabase and industry-standard security controls to protect
              your data. While we apply reasonable safeguards, no method of
              electronic transmission or storage is 100% secure.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#2C0703]">
              4. Analytics & Cookies
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5A4D4A] leading-relaxed">
              We use privacy-conscious analytics and essential browser storage to
              understand site traffic and improve the Orbent experience.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#2C0703]">
              5. Third-Party Services
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5A4D4A] leading-relaxed">
              We rely on trusted infrastructure providers such as Supabase for
              waitlist data management. These providers maintain their own
              privacy policies governing their handling of data.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#2C0703]">6. Contact Us</h2>
            <p className="text-sm sm:text-[15px] text-[#5A4D4A] leading-relaxed">
              If you have questions about this Privacy Policy or wish to request
              deletion of your waitlist record, contact us at{" "}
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
            <Link to="/privacy" className="text-[#890620] font-semibold">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#2C0703] transition-colors">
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
