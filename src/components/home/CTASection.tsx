import { motion } from "framer-motion";
import { Ship } from "lucide-react";

export default function CTASection() {
  return (
    <section id="contact" className="relative z-20">
      {/* Banner Visual Container - Light Style */}
      <div className="relative min-h-[420px] bg-gradient-to-b from-white to-neutral-light flex items-center justify-center text-primary-dark py-24 border-t border-neutral-dark/5">
        
        {/* Content Block */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center gap-6 sm:gap-8"
          >
            <div className="p-3 bg-primary/5 rounded-full shrink-0 border border-primary/10 text-primary">
              <Ship className="h-6 w-6" />
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-3xl text-primary-dark">
              Ready to Source from India?
            </h2>
            
            <p className="text-neutral-dark/80 text-base md:text-lg max-w-2xl leading-relaxed">
              Connect with Empire Group for quality pulses and spices for your global market.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
              <a
                href="mailto:jaybarochiya07@gmail.com"
                className="px-8 py-4 bg-primary hover:bg-primary-dark text-white font-bold rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Get in Touch
              </a>
              <a
                href="tel:+916353425545"
                className="px-8 py-4 bg-white hover:bg-neutral-light text-primary border border-primary/20 font-bold rounded-full transition-all duration-300 shadow-sm"
              >
                Request a Quote
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
