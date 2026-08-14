import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { products } from "../../data/products";
import { ArrowRight } from "lucide-react";

export default function FeaturedProducts() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent block mb-3">
            Our Products
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary-dark mb-4">
            From India to the World
          </h2>
          <div className="h-0.5 w-16 bg-accent mx-auto mb-6"></div>
          <p className="text-neutral-dark/75 text-base md:text-lg">
            Explore our range of carefully sourced agricultural pulses and premium spices.
          </p>
        </div>

        {/* Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={cardVariants}
              className="group flex flex-col bg-white rounded-xl border border-neutral-dark/10 overflow-hidden shadow-sm hover:shadow-lg hover:border-accent/40 transition-all duration-300"
            >
              {/* Product Image Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-light">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Floating Category Tag */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm py-1 px-3.5 rounded-full text-xs font-semibold text-primary border border-primary/10">
                  {product.category}
                </div>
              </div>

              {/* Product Copy Details */}
              <div className="p-6 flex flex-col flex-grow items-start text-left">
                <h3 className="font-serif text-xl font-bold text-primary-dark mb-2 group-hover:text-accent transition-colors duration-300">
                  {product.name}
                </h3>
                <p className="text-xs text-accent font-semibold mb-3 tracking-wide uppercase">
                  Origin: {product.origin.split(",")[0]}
                </p>
                <p className="text-neutral-dark/70 text-sm leading-relaxed mb-6 flex-grow">
                  {product.shortDesc}
                </p>

                {/* Card CTA Actions */}
                <div className="w-full pt-4 border-t border-neutral-dark/5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-neutral-dark/50">
                    {product.grade.split(" ")[0]} Grade
                  </span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-accent transition-colors duration-300 group/link"
                  >
                    View Product
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-1" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Products Wrapper */}
        <div className="mt-16">
          <a
            href="#products"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-neutral-light hover:bg-neutral-dark/5 text-primary border border-primary/10 rounded-full font-semibold transition-all duration-300 shadow-sm"
          >
            View All Products
            <ArrowRight className="h-4 w-4 text-accent" />
          </a>
        </div>
      </div>
    </section>
  );
}
