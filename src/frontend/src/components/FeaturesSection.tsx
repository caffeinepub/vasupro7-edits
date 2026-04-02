import {
  Camera,
  Crosshair,
  Film,
  Key,
  Layers,
  Palette,
  Scissors,
  Wand2,
} from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: Wand2,
    title: "AI Generative Fill",
    description:
      "Remove objects or extend backgrounds using neural networks. Seamless, photorealistic results in seconds.",
    gradient: "from-purple-500 to-violet-600",
    glowColor: "oklch(0.52 0.22 290 / 0.2)",
  },
  {
    icon: Camera,
    title: "RAW Support",
    description:
      "Full bit-depth editing for professional photography. Preserve every detail of your original captures.",
    gradient: "from-blue-500 to-cyan-500",
    glowColor: "oklch(0.56 0.18 230 / 0.2)",
  },
  {
    icon: Palette,
    title: "Advanced Color Grading",
    description:
      "HSL sliders, curves, and 3D LUT support. Professional-grade color science at your fingertips.",
    gradient: "from-orange-500 to-amber-500",
    glowColor: "oklch(0.73 0.12 75 / 0.2)",
  },
  {
    icon: Layers,
    title: "Layer-Based System",
    description:
      "Non-destructive editing with blending modes. Unlimited creative control without sacrificing your originals.",
    gradient: "from-green-500 to-emerald-500",
    glowColor: "oklch(0.6 0.18 150 / 0.2)",
  },
  {
    icon: Film,
    title: "Multi-Track Timeline",
    description:
      "Support for 4K/8K video, audio, and overlay tracks. Professional editing power in the browser.",
    gradient: "from-pink-500 to-rose-500",
    glowColor: "oklch(0.56 0.2 310 / 0.2)",
  },
  {
    icon: Crosshair,
    title: "AI Motion Tracking",
    description:
      "Automatically attach text or effects to moving objects. Let AI handle the precision work.",
    gradient: "from-purple-500 to-pink-500",
    glowColor: "oklch(0.54 0.21 300 / 0.2)",
  },
  {
    icon: Scissors,
    title: "Chroma Key",
    description:
      "High-fidelity green screen removal. Professional-grade compositing for broadcast-quality results.",
    gradient: "from-teal-500 to-green-500",
    glowColor: "oklch(0.62 0.16 165 / 0.2)",
  },
  {
    icon: Key,
    title: "Keyframe Animation",
    description:
      "Precise control over opacity, scale, and position. Craft stunning animations with frame-perfect accuracy.",
    gradient: "from-yellow-500 to-amber-400",
    glowColor: "oklch(0.78 0.14 80 / 0.2)",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 lg:py-32">
      {/* Section ambient glow */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 0%, oklch(0.52 0.22 290 / 0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-brand-gold mb-3">
            PROFESSIONAL TOOLS
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight">
            KEY <span className="gradient-text-purple">FEATURES</span>
          </h2>
          <p className="mt-4 text-text-secondary max-w-2xl mx-auto">
            Everything you need to create stunning content — from AI-powered
            tools to professional-grade workflows.
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              data-ocid={`features.item.${index + 1}`}
              className="group relative card-surface rounded-2xl p-6 cursor-default transition-all duration-300 hover:border-brand-purple/40"
              style={{
                boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
              }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${feature.glowColor}, transparent 70%)`,
                }}
              />

              {/* Icon */}
              <div
                className={`w-11 h-11 rounded-xl mb-4 flex items-center justify-center bg-gradient-to-br ${feature.gradient} bg-opacity-20`}
              >
                <feature.icon className="w-5 h-5 text-white" />
              </div>

              {/* Content */}
              <h3 className="font-display text-sm font-bold mb-2 tracking-tight">
                {feature.title}
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
