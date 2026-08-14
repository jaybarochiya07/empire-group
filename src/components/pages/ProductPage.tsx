import { useState, useEffect, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "../../data/products";
import type { Product } from "../../data/products";
import { X, MapPin, BadgeCheck, Package, Mail } from "lucide-react";

export default function ProductPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isInquiryMode, setIsInquiryMode] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    quantity: "",
    destination: "",
    message: ""
  });

  const closeModal = () => {
    setSelectedProduct(null);
    setIsInquiryMode(false);
    setIsSubmitted(false);
    setFormData({
      fullName: "",
      companyName: "",
      email: "",
      phone: "",
      quantity: "",
      destination: "",
      message: ""
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  useEffect(() => {
    const handleHashSelection = () => {
      const fullHash = window.location.hash.substring(1);
      const [path, queryString] = fullHash.split("?");
      if (path === "product" && queryString) {
        const params = new URLSearchParams(queryString);
        const productParam = params.get("product");
        if (productParam) {
          const matchedProduct = products.find((p) => p.id === productParam);
          if (matchedProduct) {
            setSelectedProduct(matchedProduct);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }
      }
    };
    window.addEventListener("hashchange", handleHashSelection);
    setTimeout(handleHashSelection, 150);
    return () => window.removeEventListener("hashchange", handleHashSelection);
  }, []);

  // Group products by category
  const pulsesList = products.filter((p) => p.category === "Pulses");
  const spicesList = products.filter((p) => p.category === "Spices");

  return (
    <div className="bg-white min-h-screen pt-36 pb-24 text-neutral-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Banner / Title */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent block mb-3 font-sans">
            EXPORT CATALOG
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-primary-dark mb-4">
            Our Export Commodities
          </h1>
          <div className="h-0.5 w-16 bg-accent mx-auto mb-6"></div>
          <p className="text-neutral-dark/70 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Empire Group supplies certified premium agricultural commodities sourced from the best Indian cultivation zones directly to international ports.
          </p>
        </div>

        {/* CATEGORY 1: PULSES */}
        <div className="mb-24">
          {/* Category Heading */}
          <div className="flex items-center gap-3 mb-10 border-b border-neutral-dark/10 pb-4 text-left">
            <span className="h-2.5 w-2.5 rounded-full bg-accent"></span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-dark tracking-wide uppercase">
              PULSES
            </h2>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {pulsesList.map((product) => (
              <div
                key={product.id}
                className="group flex flex-col bg-white rounded-xl border border-neutral-dark/10 overflow-hidden shadow-sm hover:shadow-md hover:border-accent/40 transition-all duration-300 text-left"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-light">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Product Info */}
                <div className="p-6 flex flex-col flex-grow items-start justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-primary-dark mb-3 group-hover:text-accent transition-colors duration-300">
                      {product.name}
                    </h3>
                    <p className="text-neutral-dark/70 text-sm leading-relaxed mb-6">
                      {product.shortDesc}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-sm w-full text-center cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CATEGORY 2: SPICES */}
        <div>
          {/* Category Heading */}
          <div className="flex items-center gap-3 mb-10 border-b border-neutral-dark/10 pb-4 text-left">
            <span className="h-2.5 w-2.5 rounded-full bg-accent"></span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-dark tracking-wide uppercase">
              SPICES
            </h2>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {spicesList.map((product) => (
              <div
                key={product.id}
                className="group flex flex-col bg-white rounded-xl border border-neutral-dark/10 overflow-hidden shadow-sm hover:shadow-md hover:border-accent/40 transition-all duration-300 text-left"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-light">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Product Info */}
                <div className="p-6 flex flex-col flex-grow items-start justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-primary-dark mb-3 group-hover:text-accent transition-colors duration-300">
                      {product.name}
                    </h3>
                    <p className="text-neutral-dark/70 text-sm leading-relaxed mb-6">
                      {product.shortDesc}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-sm w-full text-center cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Dynamic Details Modal Overlay */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            ></motion.div>

            {/* Modal body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.4 }}
              className="bg-white w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl z-10 relative text-left border border-neutral-dark/10 flex flex-col md:flex-row max-h-[90vh] md:max-h-none overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black text-white rounded-full transition-colors z-20 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              {/* Left Column Image */}
              <div className="w-full md:w-5/12 relative min-h-[220px] md:min-h-full bg-neutral-light shrink-0">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              {/* Right Column Details */}
              <div className="w-full md:w-7/12 p-8 flex flex-col justify-between min-h-[450px]">
                {isSubmitted ? (
                  <div className="flex-grow flex flex-col items-center justify-center text-center p-6 my-auto">
                    <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                      <BadgeCheck className="h-10 w-10 text-primary" />
                    </div>
                    <h4 className="font-serif text-2xl font-bold text-primary-dark mb-4">
                      Inquiry Submitted
                    </h4>
                    <p className="text-neutral-dark/80 text-sm leading-relaxed max-w-sm mb-8">
                      Thank you! Your inquiry has been submitted. Our export team will contact you shortly.
                    </p>
                    <button
                      onClick={closeModal}
                      className="px-8 py-3 bg-primary hover:bg-primary-dark text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md cursor-pointer"
                    >
                      Close Modal
                    </button>
                  </div>
                ) : isInquiryMode ? (
                  <form onSubmit={handleSubmit} className="flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-6 pb-3 border-b border-neutral-dark/10">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-accent bg-primary/5 py-1 px-3.5 rounded-full border border-primary/5">
                            Request a Quote
                          </span>
                          <h3 className="font-serif text-xl font-bold text-primary-dark mt-2">
                            Inquire: {selectedProduct.name}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => setIsInquiryMode(false)}
                          className="text-xs text-primary hover:text-accent font-bold uppercase tracking-wider transition-colors duration-300"
                        >
                          Back to Details
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="md:col-span-2">
                          <label className="block text-[10px] font-bold text-neutral-dark/60 uppercase tracking-wider mb-1.5">
                            Product Name (Auto-filled)
                          </label>
                          <input
                            type="text"
                            readOnly
                            value={selectedProduct.name}
                            className="w-full px-4 py-2.5 bg-neutral-light border border-neutral-dark/10 rounded-lg text-sm text-neutral-dark/70 font-semibold focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-neutral-dark/60 uppercase tracking-wider mb-1.5">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            className="w-full px-4 py-2.5 bg-white border border-neutral-dark/20 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg text-sm text-neutral-dark focus:outline-none"
                            placeholder="John Doe"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-neutral-dark/60 uppercase tracking-wider mb-1.5">
                            Company Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.companyName}
                            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                            className="w-full px-4 py-2.5 bg-white border border-neutral-dark/20 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg text-sm text-neutral-dark focus:outline-none"
                            placeholder="Empire Trading Ltd."
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-neutral-dark/60 uppercase tracking-wider mb-1.5">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-2.5 bg-white border border-neutral-dark/20 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg text-sm text-neutral-dark focus:outline-none"
                            placeholder="email@example.com"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-neutral-dark/60 uppercase tracking-wider mb-1.5">
                            WhatsApp / Phone *
                          </label>
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-4 py-2.5 bg-white border border-neutral-dark/20 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg text-sm text-neutral-dark focus:outline-none"
                            placeholder="+1 234 567 890"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-neutral-dark/60 uppercase tracking-wider mb-1.5">
                            Required Quantity *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.quantity}
                            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                            className="w-full px-4 py-2.5 bg-white border border-neutral-dark/20 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg text-sm text-neutral-dark focus:outline-none"
                            placeholder="e.g. 25 Metric Tons"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-neutral-dark/60 uppercase tracking-wider mb-1.5">
                            Destination Country *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.destination}
                            onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                            className="w-full px-4 py-2.5 bg-white border border-neutral-dark/20 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg text-sm text-neutral-dark focus:outline-none"
                            placeholder="e.g. United Kingdom"
                          />
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-[10px] font-bold text-neutral-dark/60 uppercase tracking-wider mb-1.5">
                            Message / Requirements
                          </label>
                          <textarea
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            className="w-full px-4 py-2 bg-white border border-neutral-dark/20 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg text-sm text-neutral-dark h-20 resize-none focus:outline-none"
                            placeholder="Enter any specific packaging, grade, or shipping requests..."
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary-dark text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 w-full text-center shadow-md cursor-pointer mt-4"
                    >
                      Send Inquiry
                    </button>
                  </form>
                ) : (
                  <>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-accent bg-primary/5 py-1 px-3.5 rounded-full border border-primary/5">
                        {selectedProduct.category}
                      </span>
                      
                      <h3 className="font-serif text-2xl md:text-3xl font-bold text-primary-dark mt-4 mb-4">
                        {selectedProduct.name}
                      </h3>
                      
                      <p className="text-neutral-dark/75 text-sm md:text-base leading-relaxed mb-6">
                        {selectedProduct.description}
                      </p>

                      {/* Metadata fields */}
                      <div className="space-y-3.5 border-t border-neutral-dark/10 pt-5 mb-8">
                        <div className="flex items-center gap-3 text-sm">
                          <MapPin className="h-4.5 w-4.5 text-accent shrink-0" />
                          <span className="font-sans font-semibold text-primary-dark/80">Origin:</span>
                          <span className="text-neutral-dark/70 font-medium">{selectedProduct.origin}</span>
                        </div>
                        
                        <div className="flex items-center gap-3 text-sm">
                          <BadgeCheck className="h-4.5 w-4.5 text-accent shrink-0" />
                          <span className="font-sans font-semibold text-primary-dark/80">Grade:</span>
                          <span className="text-neutral-dark/70 font-medium">{selectedProduct.grade}</span>
                        </div>

                        <div className="flex items-center gap-3 text-sm">
                          <Package className="h-4.5 w-4.5 text-accent shrink-0" />
                          <span className="font-sans font-semibold text-primary-dark/80">Packaging:</span>
                          <span className="text-neutral-dark/70 font-medium">{selectedProduct.packaging}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setIsInquiryMode(true)}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary-dark text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 w-full text-center shadow-md cursor-pointer mt-auto"
                    >
                      <Mail className="h-4 w-4 text-accent" />
                      Inquire About This Product
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
