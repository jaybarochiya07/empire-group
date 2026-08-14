import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, HelpCircle } from "lucide-react";

export default function AboutPreview() {
  const [activeSlide, setActiveSlide] = useState(0);

  const images = [
    "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=900&auto=format&fit=crop", // Container ship / international port
    "https://thumbs.dreamstime.com/b/arranged-white-bowls-uncooked-pulses-grains-seeds-w-wood-above-95734816.jpg?w=992", // Indian pulses / grains
    "https://images.unsplash.com/photo-1716816211590-c15a328a5ff0?q=80&w=900&auto=format&fit=crop", // Premium spices / agricultural products
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [images.length]);

  const pillars = [
    "Quality Sourcing",
    "Reliable Supply",
    "Global Export",
    "On-Time Delivery",
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Interactive Image Carousel */}
          <div className="lg:col-span-6 relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden shadow-2xl bg-neutral-light border border-neutral-dark/5 group">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeSlide}
                src={images[activeSlide]}
                alt="Empire Group Global Import Export Sourcing"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
            
            {/* Carousel navigation indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20 bg-black/30 backdrop-blur-sm py-2 px-3.5 rounded-full">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2.5 w-2.5 rounded-full transition-all duration-350 cursor-pointer ${
                    activeSlide === idx ? "bg-accent scale-110 w-6" : "bg-white/50 hover:bg-white"
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right Column: Copy information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 text-left"
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <HelpCircle className="h-4 w-4 text-accent" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
                About Us
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary-dark leading-tight mb-6">
              About Empire Group
            </h2>
            <p className="text-neutral-dark/80 text-base md:text-lg leading-relaxed mb-8">
              At Empire Group, established in 2026, we simplify global trade by sourcing premium Indian agricultural products. We facilitate direct bulk trade transactions across international ports with strict quality checks, dependable packaging, and efficient logistics.
            </p>

            {/* 4 Pillars checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 border-t border-neutral-dark/10 pt-8">
              {pillars.map((pillar) => (
                <div key={pillar} className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-accent shrink-0" />
                  <span className="text-sm font-semibold text-primary-dark/85 font-sans">
                    {pillar}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-full font-semibold transition-all duration-300 shadow-sm"
            >
              Get in touch
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
