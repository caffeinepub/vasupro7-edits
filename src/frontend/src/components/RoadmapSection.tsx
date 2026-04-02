import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

const phases = [
  {
    phase: "Phase 1",
    title: "MVP",
    period: "Q1 2026",
    description:
      "Setup basic UI and Google Login integration. Implement basic trimming and filtering tools for immediate creative work.",
    status: "active",
    color: "var(--purple-glow)",
  },
  {
    phase: "Phase 2",
    title: "Premium Integration",
    period: "Q2 2026",
    description:
      "Deploy AI-driven tools including Auto-reframe and Background removal. Integrate the high-speed download pipeline.",
    status: "upcoming",
    color: "var(--magenta)",
  },
  {
    phase: "Phase 3",
    title: "Beta Testing",
    period: "Q3 2026",
    description:
      "Private testing for the founders to ensure VASUPRO7 Edits brand standards are met. Performance optimization.",
    status: "upcoming",
    color: "var(--gold)",
  },
  {
    phase: "Phase 4",
    title: "Global Deployment",
    period: "Q4 2026",
    description:
      "Full launch on iOS, Android, and Web platforms. Global availability for professional creators worldwide.",
    status: "upcoming",
    color: "var(--gold-light)",
  },
];

export default function RoadmapSection() {
  return (
    <section id="roadmap" className="relative py-24 lg:py-32">
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 40% 50% at 0% 50%, oklch(0.52 0.22 290 / 0.05) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-brand-gold mb-3">
            THE JOURNEY
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight">
            INNOVATION <span className="gradient-text-purple">PATHWAY</span>
          </h2>
          <p className="mt-4 text-text-secondary max-w-xl mx-auto">
            Our phased approach to delivering the world-class editing platform
            you deserve.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-8 sm:left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{
              background:
                "linear-gradient(to bottom, oklch(var(--purple-glow)), oklch(var(--magenta)), oklch(var(--gold)))",
              boxShadow: "0 0 10px oklch(0.52 0.22 290 / 0.4)",
            }}
          />

          <div className="flex flex-col gap-12">
            {phases.map((phase, index) => (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                data-ocid={`roadmap.item.${index + 1}`}
                className={`relative flex ${
                  index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                } flex-row items-start gap-6 sm:gap-0`}
              >
                {/* Mobile/left content */}
                <div
                  className={`sm:w-[calc(50%-2.5rem)] ${
                    index % 2 === 0
                      ? "sm:text-right sm:pr-10"
                      : "sm:text-left sm:pl-10 sm:order-last"
                  } pl-16 sm:pl-0 flex-1 sm:flex-none`}
                >
                  <div
                    className={`card-surface rounded-2xl p-5 transition-all hover:border-brand-purple/30 ${
                      phase.status === "active"
                        ? "border-brand-purple/40 shadow-purple-glow"
                        : ""
                    }`}
                  >
                    <div
                      className="flex items-center gap-2 mb-1 flex-wrap sm:justify-end"
                      style={{
                        justifyContent:
                          index % 2 !== 0 ? "flex-start" : undefined,
                      }}
                    >
                      <span
                        className="text-xs font-bold uppercase tracking-widest"
                        style={{ color: `oklch(${phase.color})` }}
                      >
                        {phase.phase}
                      </span>
                      <span className="text-xs text-text-muted-brand">•</span>
                      <span className="text-xs text-text-muted-brand font-medium">
                        {phase.period}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold mb-2">
                      {phase.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {phase.description}
                    </p>
                    {phase.status === "active" && (
                      <div
                        className="mt-3 flex items-center gap-1.5"
                        style={{
                          justifyContent:
                            index % 2 !== 0 ? "flex-start" : undefined,
                        }}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-purple" />
                        <span className="text-xs text-brand-purple font-medium">
                          In Progress
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Timeline Node */}
                <div className="absolute left-8 sm:left-1/2 top-4 -translate-x-1/2 flex items-center justify-center">
                  <div
                    className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                    style={{
                      borderColor: `oklch(${phase.color})`,
                      background:
                        phase.status === "active"
                          ? `oklch(${phase.color})`
                          : "oklch(0.092 0.018 275)",
                      boxShadow: `0 0 12px oklch(${phase.color} / 0.6)`,
                    }}
                  >
                    {phase.status === "active" && (
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ background: "white" }}
                      />
                    )}
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden sm:block sm:w-[calc(50%-2.5rem)]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
