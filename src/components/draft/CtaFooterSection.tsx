import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function CtaSection({ onJoinWaitlist }: { onJoinWaitlist?: () => void }) {
  return (
    <section className="draft-section-wine" style={{ paddingBlock: 72 }}>
      <div
        className="draft-wrap"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <div>
          <h2 className="draft-h2">Get 5 live buyers for your agency.</h2>
          <p className="draft-lead">
            Join the waitlist for early access and a custom sample sheet.
          </p>
        </div>

        <button
          type="button"
          onClick={onJoinWaitlist}
          className="tactile-btn tactile-btn-light"
        >
          Join waitlist <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}

export function FooterStrip() {
  return (
    <footer className="draft-wrap draft-footer">
      <span>
        Orbent — Social Buyer Intelligence · Built by{" "}
        <a href="https://www.sohamxyz.com/" rel="author">
          Soham Mitra
        </a>{" "}
        &amp;{" "}
        <a
          href="https://www.linkedin.com/in/parth-belwal-6b8124427/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Parth Belwal
        </a>
      </span>
      <nav className="draft-footer-links" aria-label="Footer">
        <a href="#how-it-works">How it works</a>
        <a href="#showcase">Showcase</a>
        <a href="#pricing">Pricing</a>
        <a href="#faq">FAQ</a>
        <Link to="/privacy">Privacy</Link>
        <Link to="/terms">Terms</Link>
      </nav>
    </footer>
  );
}
