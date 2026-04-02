import { Button } from "@/components/ui/button";
import { Menu, Sparkles, X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { ModalType } from "../App";
import { useActor } from "../hooks/useActor";

interface NavbarProps {
  onOpenModal: (modal: ModalType) => void;
  onScrollTo: (id: string) => void;
  isAdmin: boolean;
  onToggleAdmin: () => void;
  onAdminStatusChange: (isAdmin: boolean) => void;
}

const navLinks = [
  { label: "Features", id: "features" },
  { label: "Roadmap", id: "roadmap" },
  { label: "Team", id: "founders" },
  { label: "Contact", id: "contact" },
];

export default function Navbar({
  onOpenModal,
  onScrollTo,
  isAdmin,
  onToggleAdmin,
  onAdminStatusChange,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { actor } = useActor();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!actor) return;
    actor
      .isCallerAdmin()
      .then(onAdminStatusChange)
      .catch(() => {});
  }, [actor, onAdminStatusChange]);

  const handleNavClick = (id: string) => {
    onScrollTo(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? "glass-dark" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onScrollTo("hero")}
            className="flex items-center gap-2 cursor-pointer group"
            data-ocid="nav.link"
          >
            <div className="w-8 h-8 rounded-lg overflow-hidden">
              <img
                src="/assets/generated/vasupro7-logo-transparent.dim_120x120.png"
                alt="VASUPRO7 Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              <span className="gradient-text-purple">VASUPRO7</span>
              <span className="text-foreground ml-1 opacity-90">Edits</span>
            </span>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                data-ocid="nav.link"
                className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-foreground transition-colors rounded-lg hover:bg-surface-3 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onOpenModal("privacy")}
              data-ocid="nav.link"
              className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-foreground transition-colors rounded-lg hover:bg-surface-3 cursor-pointer"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onOpenModal("terms")}
              data-ocid="nav.link"
              className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-foreground transition-colors rounded-lg hover:bg-surface-3 cursor-pointer"
            >
              Terms
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={onToggleAdmin}
                data-ocid="nav.link"
                className="px-4 py-2 text-sm font-medium text-brand-gold hover:text-brand-gold-light transition-colors rounded-lg hover:bg-surface-3 cursor-pointer"
              >
                Admin
              </button>
            )}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <Button
              type="button"
              onClick={() => onScrollTo("waitlist")}
              data-ocid="nav.primary_button"
              className="btn-purple rounded-full px-6 py-2 text-sm font-semibold uppercase tracking-wide glow-purple border-0"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              JOIN WAITLIST
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-text-secondary hover:text-foreground cursor-pointer"
            data-ocid="nav.toggle"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden py-4 border-t border-border"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className="px-4 py-3 text-sm font-medium text-text-secondary hover:text-foreground text-left cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  onOpenModal("privacy");
                  setMobileOpen(false);
                }}
                className="px-4 py-3 text-sm font-medium text-text-secondary hover:text-foreground text-left cursor-pointer"
              >
                Privacy
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenModal("terms");
                  setMobileOpen(false);
                }}
                className="px-4 py-3 text-sm font-medium text-text-secondary hover:text-foreground text-left cursor-pointer"
              >
                Terms
              </button>
              <Button
                type="button"
                onClick={() => {
                  onScrollTo("waitlist");
                  setMobileOpen(false);
                }}
                className="btn-purple mx-4 mt-2 rounded-full border-0"
              >
                JOIN WAITLIST
              </Button>
            </div>
          </motion.div>
        )}
      </nav>
    </header>
  );
}
