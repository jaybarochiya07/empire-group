import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ArrowDown, ShieldCheck, Briefcase, Users, Star } from "lucide-react";

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const stats = [
    { icon: ShieldCheck, text: "Quality Sourced" },
    { icon: Briefcase, text: "CSR Initiatives" },
    { icon: Users, text: "Careers Sourced" },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-12 text-white bg-primary-dark"
    >
      {/* FULL BACKGROUND IMAGE with dark overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1600&auto=format&fit=crop"
          alt="Empire Group Indian Quality Sourcing Container Cargo Ship"
          className="w-full h-full object-cover object-center"
        />
        {/* Deep primary dark gradient overlay for optimal readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary-dark/80 to-transparent"></div>
        {/* Subtle grid pattern overlay for high-tech premium trade feel */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(197,160,89,0.08),transparent)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[50vh]">
          {/* Headline Overlay Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-8 flex flex-col justify-center text-left"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 mb-5">
              <span className="h-px w-8 bg-accent"></span>
              <span className="text-xs font-bold tracking-[0.25em] text-accent uppercase font-sans">
                Bangalore &bull; Karnataka &bull; India
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={itemVariants}
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-semibold leading-[1.15] mb-6 tracking-tight"
            >
              Delivering <span className="text-accent italic font-normal">Indian Quality</span> <br />
              to Global Markets
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={itemVariants}
              className="text-white/80 text-base sm:text-lg md:text-xl leading-relaxed max-w-xl mb-10"
            >
              Empire Group delivers quality Indian agricultural pulses and premium spices to customers and markets around the world.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            >
              <a
                href="#contact"
                className="px-8 py-4 bg-accent hover:bg-accent-dark text-primary-dark rounded-full font-bold transition-all duration-300 text-center shadow-lg hover:scale-[1.02]"
              >
                Get in touch
              </a>
              <a
                href="#products"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/25 rounded-full font-semibold transition-all duration-300 text-center backdrop-blur-sm"
              >
                Explore Products
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating statistics strip aligned exactly at the bottom of the hero container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 bg-white border border-neutral-dark/10 py-6 px-8 rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 text-neutral-dark"
        >
          <div className="grid grid-cols-3 gap-6 md:gap-12 w-full md:w-auto">
            {stats.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
                  <div className="p-2.5 bg-neutral-light rounded-xl border border-primary/5 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-primary-dark/80 font-sans">
                    {item.text}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="h-px w-full md:h-10 md:w-px bg-neutral-dark/15"></div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="flex gap-0.5 text-accent">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4.5 w-4.5 fill-current" />
              ))}
            </div>
            <div className="text-left">
              <p className="text-lg font-bold text-primary leading-none">1000+</p>
              <p className="text-xs font-medium text-neutral-dark/50 uppercase tracking-wide">
                Satisfied Clients
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Down indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden lg:block pointer-events-none">
        <ArrowDown className="h-5 w-5 animate-bounce text-accent" />
      </div>
    </section>
  );
}
