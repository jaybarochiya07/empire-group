import { motion } from "framer-motion";
import { Globe, MapPin } from "lucide-react";

export default function GlobalSection() {
  const locations = [
    { name: "Middle East", coords: "top-[42%] left-[45%]" },
    { name: "Asia Pacific", coords: "top-[48%] left-[68%]" },
    { name: "Europe", coords: "top-[28%] left-[32%]" },
    { name: "Africa", coords: "top-[62%] left-[36%]" },
  ];

  return (
    <section className="py-24 bg-primary-dark text-white relative overflow-hidden">
      {/* Background soft glow decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(197,160,89,0.08),transparent)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Block: Sourcing & Slogan Details */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 text-left"
          >
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent block mb-3 font-sans">
              GLOBAL EXPORT
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6">
              Indian Products.<br />
              <span className="text-accent italic font-normal">Global Reach.</span>
            </h2>
            <p className="text-white/70 text-base md:text-lg leading-relaxed mb-8">
              We connect quality Indian pulses and spices with customers across international markets.
            </p>

            {/* Highlight Box */}
            <div className="flex flex-col gap-3 border-l-2 border-accent pl-6 py-1">
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-accent shrink-0" />
                <span className="text-sm font-bold text-white/95 uppercase tracking-wider font-sans">
                  Global Export Network
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed max-w-sm">
                Reliable sourcing and smooth delivery from India to international markets.
              </p>
            </div>
          </motion.div>

          {/* Right Block: Minimal Map Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 relative bg-primary/10 border border-white/5 rounded-2xl p-6 aspect-[16/10] overflow-hidden flex items-center justify-center min-h-[300px]"
          >
            {/* Minimal World Map Vector Outlines */}
            <svg
              className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none select-none p-4"
              viewBox="0 0 1000 500"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            >
              <path d="M150 150h100v80h-50zM350 200h120v140h-80zM550 120h180v200h-100zM750 250h80v60z" strokeDasharray="5,5" />
              <path d="M100 200c50-20 80 10 120 5s50-30 80-10 60 50 10 70-120-20-210-65zM500 200c80-40 120 30 180 10s100-80 140 10-20 180-120 160-150-100-200-180z" />
            </svg>

            {/* Sourcing Hub Center Pin (India) */}
            <div className="absolute top-[44%] left-[51%] -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="relative flex items-center justify-center">
                <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-accent opacity-70"></span>
                <span className="relative inline-flex rounded-full h-4.5 w-4.5 bg-accent border-2 border-white shadow"></span>
                <div className="absolute top-6 whitespace-nowrap bg-accent text-primary-dark font-sans text-[10px] font-bold py-0.5 px-2.5 rounded shadow uppercase tracking-wider">
                  India
                </div>
              </div>
            </div>

            {/* Simple Destination Pins */}
            {locations.map((loc) => (
              <div key={loc.name} className={`absolute ${loc.coords} -translate-x-1/2 -translate-y-1/2 z-10 group`}>
                <div className="relative flex items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-4 w-4 rounded-full bg-white/40 opacity-55"></span>
                  <MapPin className="h-4.5 w-4.5 text-white/80 relative z-10 transition-transform duration-300 group-hover:scale-125" />
                  
                  {/* Tooltip on Hover */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute bottom-6 whitespace-nowrap bg-primary-dark border border-white/10 text-white font-sans text-xs py-1 px-2.5 rounded shadow-md pointer-events-none">
                    {loc.name}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
