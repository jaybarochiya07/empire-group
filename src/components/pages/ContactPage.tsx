import { useState, useRef, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Clock, BadgeCheck, MessageSquare } from "lucide-react";

export default function ContactPage() {
  const formRef = useRef<HTMLDivElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    country: "",
    product: "Pulses",
    quantity: "",
    message: ""
  });

  const productOptions = [
    "Pulses",
    "Spices",
    "Toor Dal",
    "Chana Dal",
    "Moong Dal",
    "Urad Dal",
    "Masoor Dal",
    "Rajma",
    "Kabuli Chana",
    "Turmeric",
    "Red Chilli",
    "Coriander",
    "Cumin",
    "Black Pepper"
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-white min-h-screen pt-36 pb-24 text-neutral-dark font-sans selection:bg-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. CONTACT PAGE HERO */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent block font-sans">
            GET IN TOUCH
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-primary-dark max-w-4xl mx-auto leading-tight">
            Let's Build a Reliable Global Supply Partnership
          </h1>
          <div className="h-0.5 w-16 bg-accent mx-auto my-6"></div>
          <p className="text-neutral-dark/70 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Connect with Empire Group for quality Indian pulses, spices and reliable international export solutions.
          </p>
        </div>

        {/* 2. MAIN LAYOUT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16 max-w-6xl mx-auto items-start text-left">
          
          {/* LEFT SIDE: CONTACT INFO & MAP CARD */}
          <div className="lg:col-span-5 space-y-8">
            <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-dark/45 font-sans border-b border-neutral-dark/5 pb-3">
              CONTACT CHANNELS
            </h3>

            {/* Info Items List */}
            <div className="space-y-6">
              
              {/* Location Card */}
              <div className="flex gap-4 p-5 rounded-2xl border border-neutral-dark/10 bg-neutral-light/20 hover:border-primary/20 transition-all duration-300">
                <div className="h-10 w-10 rounded-full bg-primary/5 flex items-center justify-center shrink-0 border border-primary/5">
                  <MapPin className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-dark/50 font-sans mb-1">
                    LOCATION
                  </h4>
                  <p className="text-primary-dark font-medium text-sm">
                    Bangalore, Karnataka, India
                  </p>
                </div>
              </div>

              {/* Phone / WhatsApp Card */}
              <div className="flex gap-4 p-5 rounded-2xl border border-neutral-dark/10 bg-neutral-light/20 hover:border-primary/20 transition-all duration-300">
                <div className="h-10 w-10 rounded-full bg-primary/5 flex items-center justify-center shrink-0 border border-primary/5">
                  <Phone className="h-5 w-5 text-accent" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-dark/50 font-sans">
                    PHONE / WHATSAPP
                  </h4>
                  <div className="flex flex-col gap-1 text-sm font-semibold">
                    <a href="tel:+916353425545" className="text-primary hover:text-accent transition-colors">
                      +91 63534 25545 (Call)
                    </a>
                    <a href="https://wa.me/916353425545" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-accent transition-colors flex items-center gap-1">
                      +91 63534 25545 (WhatsApp)
                    </a>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="flex gap-4 p-5 rounded-2xl border border-neutral-dark/10 bg-neutral-light/20 hover:border-primary/20 transition-all duration-300">
                <div className="h-10 w-10 rounded-full bg-primary/5 flex items-center justify-center shrink-0 border border-primary/5">
                  <Mail className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-dark/50 font-sans mb-1">
                    EMAIL
                  </h4>
                  <a href="mailto:jaybarochiya07@gmail.com" className="text-primary hover:text-accent text-sm font-semibold transition-colors">
                    jaybarochiya07@gmail.com
                  </a>
                </div>
              </div>

              {/* Business Hours Card */}
              <div className="flex gap-4 p-5 rounded-2xl border border-neutral-dark/10 bg-neutral-light/20 hover:border-primary/20 transition-all duration-300">
                <div className="h-10 w-10 rounded-full bg-primary/5 flex items-center justify-center shrink-0 border border-primary/5">
                  <Clock className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-dark/50 font-sans mb-1">
                    BUSINESS HOURS
                  </h4>
                  <p className="text-primary-dark font-medium text-sm">
                    24/7 Global Support
                  </p>
                </div>
              </div>

            </div>

            {/* MAP / REGIONAL LOCATION CARD */}
            <div className="border border-neutral-dark/10 rounded-2xl p-6 bg-gradient-to-br from-neutral-light/10 to-neutral-light/50 relative overflow-hidden shadow-sm">
              <div className="absolute top-[-30px] right-[-30px] h-32 w-32 bg-primary/5 rounded-full blur-2xl"></div>
              <div className="relative z-10 space-y-4">
                <span className="text-[10px] font-bold text-accent uppercase tracking-wider bg-primary/5 py-1 px-3 rounded-full border border-primary/5 inline-block">
                  REGIONAL HUB
                </span>
                <h4 className="font-serif text-lg font-bold text-primary-dark">
                  Headquarters & Logistics Sourcing
                </h4>
                <p className="text-neutral-dark/70 text-xs leading-relaxed">
                  Based in Bangalore, Karnataka, Empire Group leverages proximity to major southern agricultural cropping belts and central connectivity to Mundra and JNPT ports to coordinate seamless container shipping schedules.
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-primary">
                  <MapPin className="h-4 w-4 text-accent" />
                  <span>Bangalore, Karnataka, India</span>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE: BUSINESS INQUIRY MESSAGE & FORM */}
          <div ref={formRef} className="lg:col-span-7 border border-neutral-dark/10 rounded-3xl p-8 sm:p-10 bg-white shadow-sm space-y-8 scroll-mt-28">
            
            {/* Header / Instructions */}
            <div className="space-y-3 pb-6 border-b border-neutral-dark/10">
              <div className="flex items-center gap-2 text-accent">
                <MessageSquare className="h-5 w-5 text-accent shrink-0" />
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary-dark">
                  Tell us what you are looking for
                </h3>
              </div>
              <p className="text-neutral-dark/70 text-sm leading-relaxed">
                Share your product requirements, quantity and destination market. Our team will get back to you with the relevant information.
              </p>
            </div>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                // THE FORM
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    
                    {/* Full Name */}
                    <div>
                      <label className="block text-[10px] font-bold text-neutral-dark/60 uppercase tracking-wider mb-1.5 font-sans">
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

                    {/* Company Name */}
                    <div>
                      <label className="block text-[10px] font-bold text-neutral-dark/60 uppercase tracking-wider mb-1.5 font-sans">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        className="w-full px-4 py-2.5 bg-white border border-neutral-dark/20 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg text-sm text-neutral-dark focus:outline-none"
                        placeholder="Empire Trading Ltd."
                      />
                    </div>

                    {/* Email Address */}
                    <div>
                      <label className="block text-[10px] font-bold text-neutral-dark/60 uppercase tracking-wider mb-1.5 font-sans">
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

                    {/* Phone / WhatsApp */}
                    <div>
                      <label className="block text-[10px] font-bold text-neutral-dark/60 uppercase tracking-wider mb-1.5 font-sans">
                        Phone / WhatsApp *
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

                    {/* Country */}
                    <div>
                      <label className="block text-[10px] font-bold text-neutral-dark/60 uppercase tracking-wider mb-1.5 font-sans">
                        Country *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        className="w-full px-4 py-2.5 bg-white border border-neutral-dark/20 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg text-sm text-neutral-dark focus:outline-none"
                        placeholder="e.g. United Kingdom"
                      />
                    </div>

                    {/* Product Interested In */}
                    <div>
                      <label className="block text-[10px] font-bold text-neutral-dark/60 uppercase tracking-wider mb-1.5 font-sans">
                        Product Interested In *
                      </label>
                      <select
                        required
                        value={formData.product}
                        onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                        className="w-full px-4 py-2.5 bg-white border border-neutral-dark/20 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg text-sm text-neutral-dark focus:outline-none cursor-pointer"
                      >
                        {productOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Required Quantity */}
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold text-neutral-dark/60 uppercase tracking-wider mb-1.5 font-sans">
                        Required Quantity
                      </label>
                      <input
                        type="text"
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        className="w-full px-4 py-2.5 bg-white border border-neutral-dark/20 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg text-sm text-neutral-dark focus:outline-none"
                        placeholder="e.g. 25 Metric Tons"
                      />
                    </div>

                    {/* Message */}
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold text-neutral-dark/60 uppercase tracking-wider mb-1.5 font-sans">
                        Message *
                      </label>
                      <textarea
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-2.5 bg-white border border-neutral-dark/20 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg text-sm text-neutral-dark h-24 resize-none focus:outline-none"
                        placeholder="Please details your grade specifications, packaging preferences, and loading schedules..."
                      />
                    </div>

                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary-dark text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 w-full text-center shadow-md cursor-pointer mt-4"
                  >
                    Send Inquiry
                  </button>
                </motion.form>
              ) : (
                // SUCCESS CARD
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center text-center p-8 my-10 space-y-4"
                >
                  <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <BadgeCheck className="h-10 w-10 text-primary" />
                  </div>
                  <h4 className="font-serif text-2xl font-bold text-primary-dark">
                    Inquiry Submitted
                  </h4>
                  <p className="text-neutral-dark/80 text-sm leading-relaxed max-w-md">
                    Thank you! Your inquiry has been submitted. Our export team will contact you shortly.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        fullName: "",
                        companyName: "",
                        email: "",
                        phone: "",
                        country: "",
                        product: "Pulses",
                        quantity: "",
                        message: ""
                      });
                    }}
                    className="px-6 py-2 bg-neutral-light hover:bg-neutral-dark/10 text-primary rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

        {/* 3. FINAL CTA BLOCK */}
        <div className="bg-primary-dark text-white rounded-3xl p-8 sm:p-12 text-center shadow-lg border border-primary/20 space-y-6 mt-20 max-w-6xl mx-auto">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-wide">
            Looking for Quality Indian Pulses & Spices?
          </h3>
          <p className="text-white/70 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Let's discuss your sourcing requirements and build a dependable supply partnership.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={scrollToForm}
              className="px-8 py-3 bg-accent hover:bg-white hover:text-primary-dark text-primary-dark rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md cursor-pointer w-full sm:w-auto"
            >
              Request a Quote
            </button>
            <a
              href="https://wa.me/916353425545"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border border-white/20 hover:border-accent hover:text-accent rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer w-full sm:w-auto inline-block"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
