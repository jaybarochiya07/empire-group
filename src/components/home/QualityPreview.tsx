import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { BadgeCheck, Sparkles, Package, FileText } from "lucide-react";

export default function QualityPreview() {
  const points = [
    {
      icon: BadgeCheck,
      title: "Quality Products",
      desc: "Selected grains clean of stones and dust, Sortex-cleaned to match high international color and size grades.",
    },
    {
      icon: Sparkles,
      title: "Hygienic Handling",
      desc: "Processed in temperature-controlled facilities using automatic systems to avoid human contact contamination.",
    },
    {
      icon: Package,
      title: "Reliable Packaging",
      desc: "Export-grade multi-layer bags, paper pouches, or customized vacuum boxes protecting products from moisture.",
    },
    {
      icon: FileText,
      title: "Export Ready",
      desc: "Complying with phytosanitary approvals, customs regulations, and testing reports for hassle-free entry.",
    },
  ];

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="quality" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent block mb-3">
            Our Guarantee
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary-dark mb-4">
            Quality Is Our Commitment
          </h2>
          <div className="h-0.5 w-16 bg-accent mx-auto mb-6"></div>
          <p className="text-neutral-dark/75 text-base md:text-lg">
            We operate with zero compromises on food safety, sorting cleanliness, and export compliance.
          </p>
        </div>

        {/* Quality Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {points.map((point) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={point.title}
                variants={itemVariants}
                className="flex flex-col items-center text-center p-6 bg-neutral-light rounded-xl border border-primary/5 hover:bg-white hover:border-accent/40 hover:shadow-md transition-all duration-300 group"
              >
                <div className="p-3 bg-white group-hover:bg-primary text-primary group-hover:text-white rounded-xl border border-primary/5 transition-all duration-300 mb-5 shrink-0 shadow-sm">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-primary mb-3">
                  {point.title}
                </h3>
                <p className="text-neutral-dark/70 text-xs md:text-sm leading-relaxed">
                  {point.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
