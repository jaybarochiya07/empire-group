import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products, type Product } from "../../data/products";
import { ArrowLeft, Calendar, Mail, BadgeCheck, X, Clock, ArrowRight } from "lucide-react";

export default function BlogPage() {
  const [activePostId, setActivePostId] = useState<string | null>(null);
  
  // Inquiry form states
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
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

  const pulsesProducts = products.filter((p) => p.category === "Pulses");
  const defaultInquiryProduct = products[0]; // Toor Dal as default pre-fill

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const closeInquiryModal = () => {
    setSelectedProduct(null);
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

  const handleProductCardClick = (productId: string) => {
    window.location.hash = `#product?product=${productId}`;
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <div className="bg-white min-h-screen pt-36 pb-24 text-neutral-dark font-sans selection:bg-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <AnimatePresence mode="wait">
          {activePostId === null ? (
            // ==========================================
            // A. MAIN B2B BLOG LISTING VIEW (2 CARDS GRID)
            // ==========================================
            <motion.div
              key="list-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {/* BLOG HERO SECTION */}
              <div className="flex flex-col items-center justify-center text-center space-y-6 pt-16 pb-12 border-b border-neutral-dark/10">
                {/* Logo Brand Name */}
                <div className="flex items-center gap-1.5 select-none">
                  <span className="font-serif text-2xl sm:text-3xl font-bold tracking-wide text-primary">
                    EMPIRE
                  </span>
                  <span className="font-sans text-xl sm:text-2xl font-light tracking-widest text-accent">
                    GROUP
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse"></span>
                </div>

                <div className="space-y-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent block font-sans">
                    EMPIRE INSIGHTS
                  </span>
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-dark leading-tight">
                    From Indian Farms to Global Markets
                  </h1>
                  <p className="text-neutral-dark/70 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
                    Insights into Indian pulses, spices, quality sourcing and global agricultural trade.
                  </p>
                </div>
              </div>

              {/* 2-CARDS GRID */}
              <div className="mt-16 max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  
                  {/* CARD 1: PULSES */}
                  <div className="bg-neutral-light/35 border border-neutral-dark/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group text-left">
                    {/* Image Frame */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-neutral-light">
                      <img
                        src="/pulses-blog-cover.jpg"
                        alt="Premium Indian Pulses"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                        loading="lazy"
                      />
                      {/* Subtle B2B Brand Overlay */}
                      <div className="absolute bottom-3 left-3 bg-white/85 backdrop-blur-sm border border-neutral-dark/10 py-1.5 px-3 rounded-lg flex items-center gap-1 select-none z-10 shadow-sm">
                        <span className="font-serif text-[11px] font-bold tracking-wide text-primary">EMPIRE</span>
                        <span className="font-sans text-[9px] font-light tracking-widest text-accent">GROUP</span>
                        <span className="h-1 w-1 rounded-full bg-accent"></span>
                      </div>
                    </div>
                    {/* Card Content */}
                    <div className="p-8 flex flex-col justify-between flex-grow">
                      <div className="space-y-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-accent bg-primary/5 py-1 px-3.5 rounded-full border border-primary/5 inline-block">
                          PULSES
                        </span>
                        <h2 className="font-serif text-xl font-bold text-primary-dark hover:text-accent transition-colors duration-300 leading-snug">
                          The Journey of Indian Pulses from Farm to Global Market
                        </h2>
                        <p className="text-neutral-dark/70 text-sm leading-relaxed line-clamp-3">
                          Discover how quality Indian pulses are carefully sourced, selected and prepared to meet the needs of international markets.
                        </p>
                      </div>
                      <div className="border-t border-neutral-dark/5 pt-5 mt-6 flex justify-between items-center">
                        <div className="flex items-center gap-2.5 text-[10px] font-bold text-neutral-dark/45 uppercase tracking-wide font-sans">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-accent" />
                            Aug 14, 2026
                          </span>
                          <span className="h-1 w-1 bg-neutral-dark/30 rounded-full"></span>
                          <span className="flex items-center gap-1 font-sans">
                            <Clock className="h-3 w-3" />
                            6 min read
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            setActivePostId("pulses");
                            window.scrollTo({ top: 0, behavior: "instant" });
                          }}
                          className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-accent uppercase tracking-wider transition-colors cursor-pointer font-sans"
                        >
                          Read Article
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* CARD 2: GLOBAL TRADE */}
                  <div className="bg-neutral-light/35 border border-neutral-dark/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group text-left">
                    {/* Image Frame */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-neutral-light">
                      <img
                        src="/trade-blog-cover.jpg"
                        alt="Global Logistics & Cargo"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                        loading="lazy"
                      />
                      {/* Subtle B2B Brand Overlay */}
                      <div className="absolute bottom-3 left-3 bg-white/85 backdrop-blur-sm border border-neutral-dark/10 py-1.5 px-3 rounded-lg flex items-center gap-1 select-none z-10 shadow-sm">
                        <span className="font-serif text-[11px] font-bold tracking-wide text-primary">EMPIRE</span>
                        <span className="font-sans text-[9px] font-light tracking-widest text-accent">GROUP</span>
                        <span className="h-1 w-1 rounded-full bg-accent"></span>
                      </div>
                    </div>
                    {/* Card Content */}
                    <div className="p-8 flex flex-col justify-between flex-grow">
                      <div className="space-y-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-accent bg-primary/5 py-1 px-3.5 rounded-full border border-primary/5 inline-block">
                          GLOBAL TRADE
                        </span>
                        <h2 className="font-serif text-xl font-bold text-primary-dark hover:text-accent transition-colors duration-300 leading-snug">
                          How Indian Agricultural Products Reach Global Markets
                        </h2>
                        <p className="text-neutral-dark/70 text-sm leading-relaxed line-clamp-3">
                          From sourcing and quality inspection to packaging and international shipping, discover how Indian agricultural products are prepared for reliable export worldwide.
                        </p>
                      </div>
                      <div className="border-t border-neutral-dark/5 pt-5 mt-6 flex justify-between items-center">
                        <div className="flex items-center gap-2.5 text-[10px] font-bold text-neutral-dark/45 uppercase tracking-wide font-sans">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-accent" />
                            Aug 14, 2026
                          </span>
                          <span className="h-1 w-1 bg-neutral-dark/30 rounded-full"></span>
                          <span className="flex items-center gap-1 font-sans">
                            <Clock className="h-3 w-3" />
                            5 min read
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            setActivePostId("global-trade");
                            window.scrollTo({ top: 0, behavior: "instant" });
                          }}
                          className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-accent uppercase tracking-wider transition-colors cursor-pointer font-sans"
                        >
                          Read Article
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          ) : activePostId === "pulses" ? (
            // ==========================================
            // B. DEDICATED BLOG VIEW: PULSES
            // ==========================================
            <motion.div
              key="pulses-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mx-auto text-left"
            >
              {/* Back Button */}
              <button
                onClick={() => {
                  setActivePostId(null);
                  window.scrollTo({ top: 0, behavior: "instant" });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-neutral-light hover:bg-neutral-dark/10 text-primary rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 mb-10 cursor-pointer border border-primary/5 font-sans"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Blog
              </button>

              {/* Blog Hero Section */}
              <div className="mb-10">
                <div className="flex flex-wrap items-center gap-3.5 mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-accent bg-primary/5 py-1 px-4.5 rounded-full border border-primary/5 font-sans">
                    PULSES
                  </span>
                  <div className="flex items-center gap-1.5 select-none mr-2 font-sans font-bold">
                    <span className="font-serif text-[11px] font-bold tracking-wide text-primary">EMPIRE</span>
                    <span className="font-sans text-[9px] font-light tracking-widest text-accent">INSIGHTS</span>
                    <span className="h-1 w-1 bg-accent rounded-full"></span>
                  </div>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary-dark leading-tight mb-5">
                  The Journey of Indian Pulses from Farm to Global Market
                </h1>

                <p className="text-neutral-dark/70 text-base sm:text-lg leading-relaxed mb-6 font-sans">
                  Discover how quality Indian pulses are carefully sourced, selected and prepared to meet the requirements of international markets.
                </p>

                <div className="flex items-center gap-4 text-xs text-neutral-dark/50 font-sans font-medium pb-6 border-b border-neutral-dark/10">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-accent" />
                    Published on August 14, 2026
                  </span>
                  <span className="h-1.5 w-1.5 bg-neutral-dark/25 rounded-full"></span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    6 min read
                  </span>
                </div>
              </div>

              {/* Cover Image */}
              <div className="relative aspect-[21/9] w-full rounded-2xl overflow-hidden bg-neutral-light mb-12 shadow-sm border border-neutral-dark/5">
                <img
                  src="/pulses-blog-cover.jpg"
                  alt="Premium Pulses Cover"
                  className="w-full h-full object-cover"
                />
                {/* Logo Watermark */}
                <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur-sm border border-neutral-dark/10 py-2 px-4 rounded-xl flex items-center gap-1.5 select-none shadow-md z-10">
                  <span className="font-serif text-sm font-bold tracking-wide text-primary">EMPIRE</span>
                  <span className="font-sans text-xs font-light tracking-widest text-accent">GROUP</span>
                  <span className="h-1 w-1 bg-accent rounded-full"></span>
                </div>
              </div>

              {/* Content */}
              <article className="prose max-w-none text-neutral-dark/85 text-base sm:text-lg leading-relaxed mb-16 space-y-8 text-justify">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary-dark mb-4 border-l-4 border-accent pl-3.5 text-left">
                    Cultivating and Sourcing Premium Indian Pulses
                  </h3>
                  <p>
                    Pulses constitute a crucial foundation of global plant-based protein consumption, with India standing as the primary origin for high-grade lentils and chickpea varieties. The journey of these crops starts across major crop belts in Rajasthan, Gujarat, Madhya Pradesh, and Maharashtra. Empire Group's agricultural procurement specialists build close relationships with farming communities to ensure crops are grown under optimal environmental parameters. Monitoring crop dry-down prior to harvesting lets us guarantee low natural moisture right at the farm gate.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary-dark mb-4 border-l-4 border-accent pl-3.5 text-left">
                    Our Major Pulse Export Commodities
                  </h3>
                  <p>
                    We actively supply a comprehensive catalog of whole and split pulse selections suited for canning, packaging, and industrial food manufacturing applications worldwide:
                  </p>
                  <ul className="list-disc pl-6 space-y-2.5 my-4 text-left">
                    <li><strong>Toor Dal (Split Pigeon Peas):</strong> Sourced from Maharashtra, offering quick-cooking uniform split peas rich in fiber.</li>
                    <li><strong>Chana Dal (Split Chickpeas):</strong> Central Indian sweet-flavored chickpea selections, valued for protein powder extracts.</li>
                    <li><strong>Moong Dal (Split Green Gram):</strong> Easy-to-digest yellow split peas processed to ensure low moisture and zero black skin.</li>
                    <li><strong>Urad Dal (Split/Whole Black Gram):</strong> Automated destoned white-interior beans, perfect for export culinary foods.</li>
                    <li><strong>Masoor Dal (Split Red Lentils):</strong> Highly premium orange lentils harvested in Madhya Pradesh and graded for high purity.</li>
                    <li><strong>Rajma (Red Kidney Beans):</strong> Northern Indian bold-sized deep red kidney beans, graded for uniform size.</li>
                    <li><strong>Kabuli Chana (White Chickpeas):</strong> Bold whole chickpeas graded by specific count ranges (42-44 to 58-60 per ounce).</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary-dark mb-4 border-l-4 border-accent pl-3.5 text-left">
                    Sorting, Cleaning, and Technical Grading
                  </h3>
                  <p>
                    Raw crop harvests undergo a detailed multi-stage preparation process. First, physical destoners and mechanical aspirators draw out stones, soil dust, and crop chaff. Second, high-capacity sieves size-grade pulses to filter out under-sized or broken seeds. Third, all whole pulses are processed through Sortex color sorters. These optical cameras inspect every seed, isolating discoloration or blemishes to secure 99.9% purity levels required by B2B food safety audits.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary-dark mb-4 border-l-4 border-accent pl-3.5 text-left">
                    Strict Export Compliance & Logistics Sourcing
                  </h3>
                  <p>
                    Before leaving Indian shipping container terminals, agricultural cargo must pass NABL laboratory compliance. Every batch is certified free from chemical pesticides, aflatoxins, and microbial contamination. Empire Group coordinates all documentation, including Bill of Lading, Phytosanitary declarations, Letters of Credit, and certificates of origin. Proper packing using double-layer woven polypropylene bags with plastic inner liners safeguards the cargo from humidity, preserving crop dryness and nutritional values across long sea freight transits.
                  </p>
                </div>
              </article>

              {/* 5-Step Timeline */}
              <div className="bg-neutral-light/35 border border-neutral-dark/10 rounded-2xl p-8 sm:p-10 mb-16">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary-dark mb-8 border-b border-neutral-dark/10 pb-4 uppercase tracking-wider text-center">
                  From Farm to Global Market Process
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-6 text-center">
                  {[
                    { step: "01", title: "Farm Sourcing", desc: "Direct farm-gate purchases and pre-harvest crop checks." },
                    { step: "02", title: "Quality Selection", desc: "Rigorous moisture tests and filtering raw quality." },
                    { step: "03", title: "Cleaning & Grading", desc: "Destoning, sifting, and advanced Sortex optical sorting." },
                    { step: "04", title: "Export Packaging", desc: "Moisture-barrier double-layer food-grade bags." },
                    { step: "05", title: "Global Shipment", desc: "JNPT/Mundra port container clearance and sea logistics." }
                  ].map((item, idx) => (
                    <div key={idx} className="relative flex flex-col items-center">
                      <div className="h-12 w-12 rounded-full bg-primary/5 border border-accent text-accent font-serif font-bold text-base flex items-center justify-center mb-4">
                        {item.step}
                      </div>
                      <h4 className="font-serif font-bold text-sm text-primary-dark mb-2">{item.title}</h4>
                      <p className="text-xs text-neutral-dark/60 leading-relaxed">{item.desc}</p>
                      
                      {idx < 4 && (
                        <div className="hidden md:block absolute top-6 left-[calc(50%+24px)] w-[calc(100%-48px)] h-px bg-neutral-dark/10"></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Brand Highlight */}
              <div className="relative overflow-hidden bg-primary text-white rounded-2xl p-8 sm:p-10 mb-16 text-center shadow-lg border-l-8 border-accent">
                <p className="font-serif text-lg sm:text-xl font-bold italic max-w-3xl mx-auto leading-relaxed">
                  "From Indian farms to international markets, Empire Group focuses on quality, reliability and dependable export sourcing."
                </p>
              </div>

              {/* Related Products */}
              <div className="bg-neutral-light/20 border border-neutral-dark/10 rounded-2xl p-8 sm:p-10 mb-16">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary-dark mb-6 border-b border-neutral-dark/10 pb-4 uppercase tracking-wider">
                  Related Products
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {pulsesProducts.map((prod) => (
                    <div
                      key={prod.id}
                      className="bg-white border border-neutral-dark/10 rounded-xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-300"
                    >
                      <div
                        onClick={() => handleProductCardClick(prod.id)}
                        className="aspect-[4/3] relative bg-neutral-light overflow-hidden cursor-pointer group"
                      >
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                        />
                      </div>
                      <div className="p-5 flex flex-col flex-grow justify-between text-left">
                        <div>
                          <span className="text-[9px] font-bold text-accent uppercase tracking-wider mb-1 block">
                            {prod.category}
                          </span>
                          <h4
                            onClick={() => handleProductCardClick(prod.id)}
                            className="font-serif text-base font-bold text-primary-dark mb-2 hover:text-accent transition-colors duration-300 cursor-pointer"
                          >
                            {prod.name}
                          </h4>
                          <p className="text-neutral-dark/70 text-xs leading-relaxed line-clamp-2 mb-4">
                            {prod.shortDesc}
                          </p>
                        </div>
                        <button
                          onClick={() => setSelectedProduct(prod)}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-full font-bold text-[10px] uppercase tracking-wider transition-all duration-300 w-full text-center cursor-pointer shadow-sm font-sans"
                        >
                          <Mail className="h-3.5 w-3.5 text-accent" />
                          Inquire About Product
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Box */}
              <div className="bg-primary-dark text-white rounded-2xl p-8 sm:p-12 text-center shadow-lg border border-primary/20 space-y-6">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-wide">
                  Looking for Quality Indian Pulses?
                </h3>
                <p className="text-white/70 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
                  Connect with Empire Group for product availability, specifications and export quotations.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                  <button
                    onClick={() => {
                      if (pulsesProducts.length > 0) {
                        setSelectedProduct(pulsesProducts[0]);
                      }
                    }}
                    className="px-8 py-3 bg-accent hover:bg-white hover:text-primary-dark text-primary-dark rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md cursor-pointer w-full sm:w-auto"
                  >
                    Request a Quote
                  </button>
                  <button
                    onClick={() => {
                      window.location.hash = "#product";
                      window.scrollTo({ top: 0, behavior: "instant" });
                    }}
                    className="px-8 py-3 border border-white/20 hover:border-accent hover:text-accent rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer w-full sm:w-auto"
                  >
                    View Products
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            // ==========================================
            // C. DEDICATED BLOG VIEW: GLOBAL TRADE
            // ==========================================
            <motion.div
              key="trade-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mx-auto text-left"
            >
              {/* Back Button */}
              <button
                onClick={() => {
                  setActivePostId(null);
                  window.scrollTo({ top: 0, behavior: "instant" });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-neutral-light hover:bg-neutral-dark/10 text-primary rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 mb-10 cursor-pointer border border-primary/5 font-sans"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Blog
              </button>

              {/* Title & Category Info */}
              <div className="mb-10">
                <div className="flex flex-wrap items-center gap-3.5 mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-accent bg-primary/5 py-1 px-4.5 rounded-full border border-primary/5 font-sans">
                    GLOBAL TRADE
                  </span>
                  <div className="flex items-center gap-1.5 select-none mr-2 font-sans font-bold">
                    <span className="font-serif text-[11px] font-bold tracking-wide text-primary">EMPIRE</span>
                    <span className="font-sans text-[9px] font-light tracking-widest text-accent">INSIGHTS</span>
                    <span className="h-1 w-1 bg-accent rounded-full"></span>
                  </div>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-primary-dark leading-tight mb-5">
                  How Indian Agricultural Products Reach Global Markets
                </h1>

                <p className="text-neutral-dark/70 text-base sm:text-lg leading-relaxed mb-6 font-sans">
                  From sourcing and quality inspection to packaging and international shipping, discover how Indian agricultural products are prepared for reliable export worldwide.
                </p>

                <div className="flex items-center gap-4 text-xs text-neutral-dark/50 font-sans font-medium pb-6 border-b border-neutral-dark/10">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-accent" />
                    Published on August 14, 2026
                  </span>
                  <span className="h-1.5 w-1.5 bg-neutral-dark/25 rounded-full"></span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    5 min read
                  </span>
                </div>
              </div>

              {/* Cover Image */}
              <div className="relative aspect-[21/9] w-full rounded-2xl overflow-hidden bg-neutral-light mb-12 shadow-sm border border-neutral-dark/5">
                <img
                  src="/trade-blog-cover.jpg"
                  alt="Cargo Logistics Cover"
                  className="w-full h-full object-cover"
                />
                {/* Logo Watermark */}
                <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur-sm border border-neutral-dark/10 py-2 px-4 rounded-xl flex items-center gap-1.5 select-none shadow-md z-10">
                  <span className="font-serif text-sm font-bold tracking-wide text-primary">EMPIRE</span>
                  <span className="font-sans text-xs font-light tracking-widest text-accent">GROUP</span>
                  <span className="h-1 w-1 bg-accent rounded-full"></span>
                </div>
              </div>

              {/* Content Body */}
              <article className="prose max-w-none text-neutral-dark/85 text-base sm:text-lg leading-relaxed mb-16 space-y-8 text-justify">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary-dark mb-4 border-l-4 border-accent pl-3.5 text-left">
                    Sourcing Directly from Key Agricultural Zones
                  </h3>
                  <p>
                    Connecting Indian agriculture with international food manufacturers requires building robust local sourcing pipelines. We procure whole seeds, raw spices, and pulse crops directly from agricultural markets across major farming tracts, such as Guntur for red chillies, Nizamabad for turmeric, Rajasthan for cumin, and Maharashtra for lentils. Buying directly at farm gate allows us to oversee harvesting practices and verify early-stage moisture specs, establishing true crop traceability.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary-dark mb-4 border-l-4 border-accent pl-3.5 text-left">
                    Cleaning, sorting, and Quality inspection
                  </h3>
                  <p>
                    Raw commodities are immediately routed to our cleaning centers. Multi-deck vibrating sieves and air-aspiration machines screen out plant stems, light dust, and foreign seeds. Magnetic separators pull out metallic particulates before the crop enters high-efficiency Sortex optical sorters. Optical cameras sort grains based on predefined color spectrums, identifying shell-splits and discoloration to secure 99.9% purity. Random samples are checked by surveyors to verify that pesticide residues and aflatoxin levels are well below strict regulatory guidelines.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary-dark mb-4 border-l-4 border-accent pl-3.5 text-left">
                    Export-Grade Protective Packaging
                  </h3>
                  <p>
                    Ocean shipments must withstand high humidity and temperature changes inside cargo holds. We pack pulses and spices into food-grade, heavy woven polypropylene (PP) bags equipped with internal liners, or high-barrier multi-layer bags. Pallet wrapping and container lining prevent shifting, maintaining dryness and aroma during the long voyage.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary-dark mb-4 border-l-4 border-accent pl-3.5 text-left">
                    Documentation, Custom Clearing, and Ocean Transit
                  </h3>
                  <p>
                    Once cargo compliance is satisfied, we process all export clearing documentation. This includes Bill of Lading, Phytosanitary certificates from plant quarantine authorities, Certificate of Origin, bank release forms, and laboratory reports. Sealed shipping containers are transferred to major ocean terminals like Mundra or JNPT port, loaded onto large container vessels, and dispatched to global hubs in Europe, the Gulf, and North America.
                  </p>
                </div>
              </article>

              {/* CTA Section */}
              <div className="bg-primary-dark text-white rounded-2xl p-8 sm:p-12 text-center shadow-lg border border-primary/20 space-y-6">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-wide">
                  Looking for Reliable Indian Agricultural Products?
                </h3>
                <p className="text-white/70 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-sans">
                  Connect with Empire Group for product availability, specifications and export quotations.
                </p>
                <div className="flex items-center justify-center pt-4">
                  <button
                    onClick={() => setSelectedProduct(defaultInquiryProduct)}
                    className="px-8 py-3 bg-accent hover:bg-white hover:text-primary-dark text-primary-dark rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md cursor-pointer w-full sm:w-auto"
                  >
                    Request a Quote
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Dynamic Request Quote Form Modal Overlay */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeInquiryModal}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            ></motion.div>

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.4 }}
              className="bg-white w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl z-10 relative text-left border border-neutral-dark/10 flex flex-col md:flex-row max-h-[90vh] md:max-h-none overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={closeInquiryModal}
                className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black text-white rounded-full transition-colors z-20 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              {/* Product Thumbnail Left Side */}
              <div className="w-full md:w-5/12 relative min-h-[220px] md:min-h-full bg-neutral-light shrink-0">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              {/* Form Input Fields Right Side */}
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
                      onClick={closeInquiryModal}
                      className="px-8 py-3 bg-primary hover:bg-primary-dark text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md cursor-pointer"
                    >
                      Close Modal
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-6 pb-3 border-b border-neutral-dark/10">
                        <div>
                          {/* Brand Logo Visual */}
                          <div className="flex items-center gap-1.5 mb-3 select-none">
                            <span className="font-serif text-base font-bold tracking-wide text-primary">
                              EMPIRE
                            </span>
                            <span className="font-sans text-xs font-light tracking-widest text-accent">
                              GROUP
                            </span>
                            <span className="h-1 w-1 bg-accent rounded-full"></span>
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-accent bg-primary/5 py-1 px-3.5 rounded-full border border-primary/5">
                            Request a Quote
                          </span>
                          <h3 className="font-serif text-xl font-bold text-primary-dark mt-2">
                            Inquire: {selectedProduct.name}
                          </h3>
                        </div>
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
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
