import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Zap } from "lucide-react";
import { motion } from "motion/react";

interface HeroSectionProps {
  onScrollTo: (id: string) => void;
}

export default function HeroSection({ onScrollTo }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
    >
      {/* Background gradient + ambient glow */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 60% 40%, oklch(0.52 0.22 290 / 0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 70%, oklch(0.56 0.2 310 / 0.08) 0%, transparent 55%), linear-gradient(160deg, oklch(0.092 0.018 275) 0%, oklch(0.11 0.022 275) 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-brand-gold" />
              <span className="text-xs font-semibold tracking-widest uppercase text-brand-gold">
                ELEVATE YOUR CREATIVITY.
              </span>
            </div>

            {/* H1 */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.08] tracking-tight">
              Master Video &amp; <br className="hidden sm:block" />
              Photo Editing <br className="hidden sm:block" />
              <span className="inline-block">
                with{" "}
                <span className="gradient-text-purple">VASUPRO7 Edits.</span>
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-md">
              The premium cloud-based creative suite built for professional
              video editors, photographers, and content creators worldwide. No
              compromises. No watermarks. Pure creative freedom.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Button
                onClick={() => onScrollTo("features")}
                data-ocid="hero.primary_button"
                className="btn-gold rounded-full px-8 py-6 text-sm font-bold uppercase tracking-wide border-0 glow-gold"
              >
                EXPLORE SUITE
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                onClick={() => onScrollTo("waitlist")}
                data-ocid="hero.secondary_button"
                className="btn-purple rounded-full px-8 py-6 text-sm font-bold uppercase tracking-wide border-0 glow-purple"
              >
                JOIN THE WAITLIST
              </Button>
            </div>

            {/* Stats strip */}
            <div className="flex gap-8 pt-4 border-t border-border">
              {[
                { value: "4K/8K", label: "Export Quality" },
                { value: "AI", label: "Powered Tools" },
                { value: "100%", label: "Your Content" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-xl font-bold gradient-text-purple">
                    {stat.value}
                  </span>
                  <span className="text-xs text-text-muted-brand uppercase tracking-wide">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column — Video/Editor Card */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden card-surface shadow-card-glow">
              {/* Ambient glow ring */}
              <div
                className="absolute -inset-px rounded-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.52 0.22 290 / 0.4), oklch(0.56 0.2 310 / 0.3), oklch(0.73 0.12 75 / 0.2))",
                  padding: "1px",
                }}
              />

              {/* Editor mockup image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src="/assets/generated/hero-editor-mockup.dim_800x600.jpg"
                  alt="VASUPRO7 Edits — Professional Editing Interface"
                  className="w-full h-full object-cover"
                />
                {/* Overlay gradient */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, oklch(0.092 0.018 275 / 0.7) 0%, transparent 50%, oklch(0.092 0.018 275 / 0.2) 100%)",
                  }}
                />

                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-16 h-16 rounded-full btn-purple flex items-center justify-center cursor-pointer shadow-purple-glow"
                  >
                    <Play className="w-6 h-6 fill-current ml-1" />
                  </motion.div>
                </div>

                {/* Caption */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                  <span className="text-xs font-semibold tracking-widest uppercase text-brand-gold px-4 py-1.5 rounded-full bg-surface-1/80 backdrop-blur-sm border border-border">
                    POWERING GLOBAL CREATORS
                  </span>
                </div>
              </div>
            </div>

            {/* Floating decorative elements */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-20"
              style={{
                background:
                  "radial-gradient(circle, oklch(0.52 0.22 290), transparent 70%)",
              }}
            />
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full opacity-15"
              style={{
                background:
                  "radial-gradient(circle, oklch(0.73 0.12 75), transparent 70%)",
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
