import { Heart, Instagram, MessageCircle } from "lucide-react";
import type { ModalType } from "../App";

interface FooterProps {
  onOpenModal: (modal: ModalType) => void;
}

export default function Footer({ onOpenModal }: FooterProps) {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="relative border-t border-border">
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, oklch(0.08 0.012 275), transparent)",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center gap-5">
          {/* Row 1: Brand + Nav */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
            {/* Left: Brand */}
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-sm">
                <span className="gradient-text-purple">VASUPRO7</span>
                <span className="text-foreground opacity-80 ml-1">Edits</span>
              </span>
              <span className="text-text-muted-brand text-xs">© {year}</span>
            </div>
            {/* Center: Links */}
            <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <button
                type="button"
                onClick={() => onOpenModal("privacy")}
                className="text-xs text-text-muted-brand hover:text-foreground transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <span className="text-border text-xs">|</span>
              <button
                type="button"
                onClick={() => onOpenModal("terms")}
                className="text-xs text-text-muted-brand hover:text-foreground transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
              <span className="text-border text-xs">|</span>
              <a
                href="mailto:ackiran060@gmail.com"
                className="text-xs text-text-muted-brand hover:text-foreground transition-colors"
              >
                Contact Us
              </a>
            </nav>
            {/* Right: Caffeine attribution */}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-text-muted-brand hover:text-text-secondary transition-colors"
            >
              Built with{" "}
              <Heart className="w-3 h-3 text-brand-magenta fill-current" />{" "}
              using <span className="text-brand-purple">caffeine.ai</span>
            </a>
          </div>

          {/* Row 2: Social links */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://wa.me/917013131869"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-text-muted-brand hover:text-foreground transition-colors"
              data-ocid="footer.link"
            >
              <span
                className="inline-flex items-center justify-center w-4 h-4 rounded-full text-[9px] font-bold leading-none"
                style={{ background: "oklch(0.55 0.18 145)", color: "#fff" }}
              >
                WA
              </span>
              <MessageCircle className="w-3 h-3 text-[oklch(0.55_0.18_145)]" />
              7013131869
            </a>

            <span className="text-border text-xs">|</span>

            <a
              href="https://instagram.com/ackiran1"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-text-muted-brand hover:text-foreground transition-colors"
              data-ocid="footer.link"
            >
              <Instagram className="w-3 h-3 text-brand-magenta" />
              @ackiran1
            </a>

            <span className="text-border text-xs">|</span>

            <a
              href="https://instagram.com/vasupro7"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-text-muted-brand hover:text-foreground transition-colors"
              data-ocid="footer.link"
            >
              <Instagram className="w-3 h-3 text-brand-magenta" />
              @vasupro7
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
