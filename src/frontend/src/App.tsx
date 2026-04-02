import { Toaster } from "@/components/ui/sonner";
import { ChevronUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import AdminDashboard from "./components/AdminDashboard";
import ContactSection from "./components/ContactSection";
import FeaturesSection from "./components/FeaturesSection";
import Footer from "./components/Footer";
import FoundersSection from "./components/FoundersSection";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import PrivacyModal from "./components/PrivacyModal";
import RoadmapSection from "./components/RoadmapSection";
import SponsorsBar from "./components/SponsorsBar";
import TermsModal from "./components/TermsModal";
import WaitlistSection from "./components/WaitlistSection";

export type ModalType = "privacy" | "terms" | null;

export default function App() {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      className="min-h-screen bg-background text-foreground overflow-x-hidden"
      ref={topRef}
    >
      <Navbar
        onOpenModal={setActiveModal}
        onScrollTo={scrollToSection}
        isAdmin={isAdmin}
        onToggleAdmin={() => setShowAdmin(!showAdmin)}
        onAdminStatusChange={setIsAdmin}
      />

      <main>
        <HeroSection onScrollTo={scrollToSection} />
        <FeaturesSection />
        <RoadmapSection />
        <FoundersSection />
        <WaitlistSection />
        <ContactSection />
      </main>

      {showAdmin && isAdmin && (
        <AdminDashboard onClose={() => setShowAdmin(false)} />
      )}

      <SponsorsBar />
      <Footer onOpenModal={setActiveModal} />

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            data-ocid="app.button"
            aria-label="Back to top"
            className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full btn-purple flex items-center justify-center shadow-purple-glow cursor-pointer"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <PrivacyModal
        open={activeModal === "privacy"}
        onClose={() => setActiveModal(null)}
      />
      <TermsModal
        open={activeModal === "terms"}
        onClose={() => setActiveModal(null)}
      />

      <Toaster
        theme="dark"
        toastOptions={{
          style: {
            background: "oklch(0.135 0.018 275)",
            border: "1px solid oklch(0.25 0.022 275 / 0.6)",
            color: "white",
          },
        }}
      />
    </div>
  );
}
