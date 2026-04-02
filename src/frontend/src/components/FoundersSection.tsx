import { Crown, Mail } from "lucide-react";
import { motion } from "motion/react";

const founders = [
  {
    name: "Mr. Adhikari Chandra Kiran",
    shortName: "A. Chandra Kiran",
    role: "Co-Founder & CEO",
    bio: "Visionary entrepreneur driving the product roadmap and business strategy for VASUPRO7 Edits. Leading the platform to redefine professional creative tools globally.",
    avatar: "/assets/generated/founder-avatar-1-transparent.dim_200x200.png",
    initials: "ACK",
    accentColor: "oklch(0.52 0.22 290)",
  },
  {
    name: "Mr. Adhikari Poorna Sai Srinivas",
    shortName: "A. Poorna Sai Srinivas",
    role: "Co-Founder & CTO",
    bio: "Technical architect behind VASUPRO7's GPU-accelerated rendering engine and AI pipeline. Building the infrastructure to power next-generation creative workflows.",
    avatar: "/assets/generated/founder-avatar-2-transparent.dim_200x200.png",
    initials: "APS",
    accentColor: "oklch(0.73 0.12 75)",
  },
];

export default function FoundersSection() {
  return (
    <section id="founders" className="relative py-24 lg:py-32">
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 100%, oklch(0.56 0.2 310 / 0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-brand-gold mb-3">
            LEADERSHIP
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight">
            MEET THE <span className="gradient-text-gold">TEAM</span>
          </h2>
          <p className="mt-4 text-text-secondary max-w-xl mx-auto">
            The visionaries building the future of professional creative tools.
          </p>
        </motion.div>

        {/* Founders Grid */}
        <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {founders.map((founder, index) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              data-ocid={`founders.item.${index + 1}`}
              className="group relative card-surface rounded-3xl p-8 text-center transition-all duration-300"
              style={{
                boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
              }}
            >
              {/* Hover border glow */}
              <div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse 80% 50% at 50% 0%, ${founder.accentColor}15, transparent 70%)`,
                  border: `1px solid ${founder.accentColor}40`,
                }}
              />

              {/* Avatar */}
              <div className="relative mx-auto w-24 h-24 mb-5">
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: `radial-gradient(circle, ${founder.accentColor}40, transparent 70%)`,
                    filter: "blur(8px)",
                  }}
                />
                <img
                  src={founder.avatar}
                  alt={founder.name}
                  className="relative w-24 h-24 rounded-full object-cover border-2"
                  style={{ borderColor: `${founder.accentColor}60` }}
                />
              </div>

              {/* Crown badge */}
              <div className="flex items-center justify-center gap-1.5 mb-2">
                <Crown
                  className="w-3.5 h-3.5"
                  style={{ color: founder.accentColor }}
                />
                <span
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: founder.accentColor }}
                >
                  {founder.role}
                </span>
              </div>

              <h3 className="font-display text-lg font-bold mb-3 leading-tight">
                {founder.shortName}
              </h3>

              <p className="text-sm text-text-secondary leading-relaxed mb-5">
                {founder.bio}
              </p>

              {/* Contact */}
              <a
                href="mailto:ackiran060@gmail.com"
                className="inline-flex items-center gap-2 text-xs text-text-muted-brand hover:text-brand-gold transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                ackiran060@gmail.com
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
