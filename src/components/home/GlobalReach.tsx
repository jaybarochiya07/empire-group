import { motion } from "framer-motion";
import { Globe, MapPin } from "lucide-react";

export default function GlobalReach() {
  const locations = [
    { name: "Middle East", coords: "top-[42%] left-[45%]", example: "Dubai, Saudi Arabia (Example Markets)" },
    { name: "Asia Pacific", coords: "top-[48%] left-[68%]", example: "Singapore, Vietnam (Example Markets)" },
    { name: "Europe", coords: "top-[28%] left-[32%]", example: "Rotterdam, Hamburg (Example Markets)" },
    { name: "Africa", coords: "top-[62%] left-[36%]", example: "Mombasa, Durban (Example Markets)" },
  ];

  return (
    <section className="py-24 bg-primary-dark text-white relative overflow-hidden">
      {/* Decorative backdrop graphics */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(197,160,89,0.1),transparent)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left info content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 text-left"
          >
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent block mb-3">
              Global Logistics
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6">
              Indian Products.<br />
              <span className="text-accent italic font-normal">Global Reach.</span>
            </h2>
            <p className="text-white/70 text-base md:text-lg leading-relaxed mb-8">
              We aim to connect quality Indian agricultural pulses and premium spices with customers across international markets, utilizing direct shipping routes and established supply channels.
            </p>

            <div className="flex flex-col gap-4 border-l border-accent/30 pl-6 py-2">
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-accent shrink-0" />
                <span className="text-sm font-medium text-white/90">Multi-Port Shipping Routes</span>
              </div>
              <p className="text-xs text-white/50 leading-relaxed max-w-sm">
                Sourced in Gujarat, Maharashtra, Rajasthan, and Madhya Pradesh, and shipped efficiently from major Western Indian ports.
              </p>
            </div>
          </motion.div>

          {/* Right Map Visual with Pins */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="lg:col-span-7 relative bg-primary/20 border border-white/10 rounded-2xl p-6 aspect-[16/10] overflow-hidden flex items-center justify-center min-h-[300px]"
          >
            {/* World Map Outline SVG Vector */}
            <svg
              className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none select-none p-4"
              viewBox="0 0 1000 500"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            >
              {/* Simplistic stylized map outlines for global aesthetic */}
              <path d="M150 150h100v80h-50zM350 200h120v140h-80zM550 120h180v200h-100zM750 250h80v60z" strokeDasharray="5,5" />
              <path d="M100 200c50-20 80 10 120 5s50-30 80-10 60 50 10 70-120-20-210-65zM500 200c80-40 120 30 180 10s100-80 140 10-20 180-120 160-150-100-200-180z" />
            </svg>

            {/* Glowing lines representation */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 500">
              <path
                d="M 520 220 Q 420 180 340 160 M 520 220 Q 560 210 680 230 M 520 220 Q 460 260 380 300"
                stroke="rgba(197, 160, 89, 0.4)"
                strokeWidth="1.5"
                fill="none"
                strokeDasharray="4 4"
              />
            </svg>

            {/* Sourcing Hub Center Pin (India) */}
            <div className="absolute top-[44%] left-[51%] -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="relative flex items-center justify-center">
                <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4.5 w-4.5 bg-accent border-2 border-white shadow flex items-center justify-center"></span>
                <div className="absolute top-6 whitespace-nowrap bg-accent text-primary-dark font-sans text-[10px] font-bold py-0.5 px-2 rounded shadow">
                  Source: India
                </div>
              </div>
            </div>

            {/* Destination Pins */}
            {locations.map((loc) => (
              <div key={loc.name} className={`absolute ${loc.coords} -translate-x-1/2 -translate-y-1/2 z-10 group/pin`}>
                <div className="relative flex items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-5 w-5 rounded-full bg-white opacity-40"></span>
                  <MapPin className="h-5 w-5 text-white/90 relative z-10 transition-transform duration-300 group-hover/pin:scale-125" />
                  
                  {/* Hover tooltip for regional names */}
                  <div className="opacity-0 group-hover/pin:opacity-100 transition-opacity duration-300 absolute bottom-6 whitespace-nowrap bg-primary-dark/95 border border-accent/30 text-white font-sans text-xs py-1.5 px-3 rounded-lg shadow-lg flex flex-col gap-0.5 pointer-events-none">
                    <span className="font-semibold text-accent">{loc.name}</span>
                    <span className="text-[10px] text-white/55">{loc.example}</span>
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
