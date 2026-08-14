import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ShieldCheck, Globe2, Layers, Handshake } from "lucide-react";

export default function WhyChooseUs() {
  const cards = [
    {
      num: "01",
      icon: ShieldCheck,
      title: "Quality Assured",
      desc: "Carefully sourced pulses and spices with consistent quality standards.",
    },
    {
      num: "02",
      icon: Globe2,
      title: "Global Reach",
      desc: "Connecting Indian agricultural products with international markets.",
    },
    {
      num: "03",
      icon: Layers,
      title: "Reliable Supply",
      desc: "Dependable sourcing, secure packaging, and timely order fulfillment.",
    },
    {
      num: "04",
      icon: Handshake,
      title: "Trusted Partnership",
      desc: "Transparent business practices and long-term customer relationships.",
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

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="py-24 bg-neutral-light border-y border-neutral-dark/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent block mb-3">
            Why Choose Us
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary-dark mb-4">
            Why Choose Empire Group?
          </h2>
          <div className="h-0.5 w-16 bg-accent mx-auto mb-6"></div>
          <p className="text-neutral-dark/75 text-base md:text-lg">
            Built around quality, trust, and dependable global supply.
          </p>
        </div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.num}
                variants={cardVariants}
                className="bg-white p-8 rounded-xl border border-primary/5 shadow-sm hover:shadow-md hover:border-accent/40 transition-all duration-300 hover:-translate-y-1.5 flex flex-col items-start text-left relative overflow-hidden group"
              >
                {/* Large background number */}
                <div className="absolute top-4 right-6 font-serif text-6xl font-bold text-neutral-light group-hover:text-accent/10 transition-colors duration-300 select-none z-0">
                  {card.num}
                </div>

                {/* Icon wrapper */}
                <div className="p-3.5 bg-neutral-light rounded-xl border border-primary/5 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 mb-6 shrink-0 relative z-10">
                  <Icon className="h-6 w-6" />
                </div>

                {/* Info */}
                <h3 className="font-serif text-xl font-bold text-primary mb-3 relative z-10">
                  {card.title}
                </h3>
                <p className="text-neutral-dark/70 text-sm leading-relaxed relative z-10">
                  {card.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
