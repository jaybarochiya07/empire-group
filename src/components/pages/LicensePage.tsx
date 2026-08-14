import { motion } from "framer-motion";
import { Globe, ShieldCheck, Layers, FileText, Award, HelpCircle } from "lucide-react";

export default function LicensePage() {
  const handleContactClick = () => {
    window.location.hash = "#contact";
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const complianceCards = [
    {
      icon: <Globe className="h-6 w-6 text-accent" />,
      title: "IMPORT & EXPORT COMPLIANCE",
      desc: "Following applicable trade documentation, customs procedures and export requirements for international shipments."
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-accent" />,
      title: "PRODUCT QUALITY",
      desc: "Maintaining consistent quality standards through careful sourcing, cleaning, grading and inspection."
    },
    {
      icon: <Layers className="h-6 w-6 text-accent" />,
      title: "FOOD SAFETY & HANDLING",
      desc: "Focused on hygienic handling, proper storage and safe packaging of agricultural products."
    },
    {
      icon: <FileText className="h-6 w-6 text-accent" />,
      title: "EXPORT DOCUMENTATION",
      desc: "Supporting the required documentation and shipment processes for smooth international trade."
    }
  ];

  return (
    <div className="bg-white min-h-screen pt-36 pb-24 text-neutral-dark font-sans selection:bg-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. LICENSE PAGE HERO */}
        <div className="text-center mb-20 space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent block font-sans">
            LICENSE & COMPLIANCE
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-primary-dark max-w-4xl mx-auto leading-tight">
            Committed to Responsible Global Trade
          </h1>
          <div className="h-0.5 w-16 bg-accent mx-auto my-6"></div>
          <p className="text-neutral-dark/70 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Empire Group follows responsible sourcing, quality control and export practices to support reliable international trade.
          </p>
        </div>

        {/* 2. COMPLIANCE AREAS CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto text-left">
          {complianceCards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-neutral-light/30 border border-neutral-dark/10 rounded-2xl p-6 flex flex-col justify-between hover:border-primary/20 hover:shadow-sm transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="h-10 w-10 rounded-full bg-primary/5 flex items-center justify-center border border-primary/5">
                  {card.icon}
                </div>
                <h3 className="font-serif text-sm font-bold text-primary-dark tracking-wide uppercase">
                  {card.title}
                </h3>
                <p className="text-neutral-dark/70 text-xs sm:text-sm leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 3. TRADE COMMITMENT SECTION */}
        <div className="my-24 max-w-6xl mx-auto text-left border-y border-neutral-dark/10 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-[10px] font-bold text-accent uppercase tracking-wider bg-primary/5 py-1 px-3 rounded-full border border-primary/5 inline-block">
              OUR PLEDGE
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary-dark">
              Built on Trust, Transparency & Compliance
            </h2>
            <p className="text-neutral-dark/70 text-sm sm:text-base leading-relaxed max-w-3xl">
              We believe reliable international trade starts with transparent processes, responsible sourcing and consistent product quality. We maintain close oversight over our processing centers, working hand-in-hand with verified laboratory agencies to fulfill target compliance specs.
            </p>
          </div>
          <div className="lg:col-span-4 h-24 bg-primary/5 rounded-2xl border border-primary/10 flex items-center justify-center select-none">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-accent animate-pulse" />
              <span className="font-serif text-sm font-bold tracking-wide text-primary">EMPIRE COMPLIANT</span>
            </div>
          </div>
        </div>

        {/* 4. DOCUMENTS & CERTIFICATIONS */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-primary-dark">
            Certifications & Documents
          </h3>
          <p className="text-neutral-dark/70 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Our certifications, registrations and supporting trade documents will be displayed here as they become available.
          </p>
          
          {/* Documents Coming Soon Placeholder */}
          <div className="max-w-md mx-auto border-2 border-dashed border-primary/20 rounded-2xl p-10 bg-neutral-light/10 select-none flex flex-col items-center justify-center space-y-4 mt-6">
            <div className="h-12 w-12 rounded-full bg-primary/5 flex items-center justify-center border border-primary/5">
              <Award className="h-6 w-6 text-accent" />
            </div>
            <h4 className="text-sm font-bold text-primary-dark uppercase tracking-wider font-sans">
              Documents Coming Soon
            </h4>
            <p className="text-neutral-dark/50 text-xs max-w-xs leading-relaxed">
              Official registration clearances, phytosanitary declarations, and laboratory certificates are currently being compiled for the upcoming season.
            </p>
          </div>
        </div>

        {/* 5. CTA SECTION */}
        <div className="bg-primary-dark text-white rounded-3xl p-8 sm:p-12 text-center shadow-lg border border-primary/20 space-y-6 mt-24 max-w-6xl mx-auto">
          <div className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto">
            <HelpCircle className="h-5 w-5 text-accent" />
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-wide">
            Have a Trade or Compliance Question?
          </h3>
          <p className="text-white/70 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Contact Empire Group to discuss your sourcing and export requirements.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={handleContactClick}
              className="px-8 py-3 bg-accent hover:bg-white hover:text-primary-dark text-primary-dark rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md cursor-pointer w-full sm:w-auto"
            >
              Contact Us
            </button>
            <button
              onClick={handleContactClick}
              className="px-8 py-3 border border-white/20 hover:border-accent hover:text-accent rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer w-full sm:w-auto"
            >
              Request a Quote
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
