import { useState, useEffect } from "react";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentView, setCurrentView] = useState("home");

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.substring(1);
      if (["home", "product", "blog", "contact", "license"].includes(hash)) {
        setCurrentView(hash);
      } else {
        setCurrentView("home");
      }
    };
    window.addEventListener("hashchange", handleHash);
    handleHash();
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Product", href: "#product" },
    { name: "Blog", href: "#blog" },
    { name: "Contact", href: "#contact" },
    { name: "License", href: "#license" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4 px-4 sm:px-6 lg:px-8">
      {/* Dynamic Header Wrapper */}
      <div
        className={`mx-auto max-w-7xl transition-all duration-500 ${
          isScrolled || currentView !== "home"
            ? "bg-white/95 backdrop-blur-md shadow-lg border border-primary/10 py-3 px-6 rounded-full"
            : "bg-transparent py-5 px-2"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo Brand Name */}
          <div className="flex-shrink-0">
            <a href="#home" className="flex items-center gap-1 group">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-primary">
                EMPIRE
              </span>
              <span className="font-sans text-lg sm:text-xl font-light tracking-widest text-accent">
                GROUP
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse"></span>
            </a>
          </div>

          {/* Navigation links - hidden on tablet/mobile (xl screen transition) */}
          <div className="hidden xl:flex items-center gap-2">
            {navLinks.map((link) => {
              const linkId = link.href.substring(1);
              const isActive = currentView === linkId;
              
              return (
                <div key={link.name} className="relative group">
                  <a
                    href={link.href}
                    className={`relative px-5 py-2.5 rounded-full font-medium transition-all duration-500 text-sm whitespace-nowrap flex items-center border ${
                      isActive
                        ? "text-primary border-primary/20 bg-primary/5"
                        : "text-primary/70 border-transparent hover:text-primary hover:border-primary/10 hover:bg-neutral-light"
                    }`}
                  >
                    {link.name}
                  </a>
                </div>
              );
            })}
          </div>

          {/* Action and Phone links */}
          <div className="flex items-center gap-3">
            {/* Phone contact shortcut */}
            <div className="hidden md:block">
              <a
                href="tel:+916353425545"
                className="relative flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm text-primary hover:bg-neutral-light transition-all duration-300 border border-primary/10 group"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
                <Phone className="h-3.5 w-3.5 text-accent" />
                <span className="text-primary-dark/80 group-hover:text-primary">
                  +91 63534 25545
                </span>
              </a>
            </div>

            {/* Menu Capsule Trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm bg-primary hover:bg-primary-dark text-white border border-primary/15 transition-all duration-300 shadow-sm cursor-pointer"
            >
              <span>
                {isMobileMenuOpen ? (
                  <X className="h-4 w-4 text-accent" />
                ) : (
                  <Menu className="h-4 w-4 text-accent" />
                )}
              </span>
              <span className="hidden xs:inline">Menu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Floating Menu Drawer */}
      <div
        className={`absolute top-full left-4 right-4 bg-white/95 backdrop-blur-md shadow-2xl rounded-2xl border border-primary/10 transition-all duration-300 mt-2 p-6 overflow-hidden ${
          isMobileMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="space-y-2">
          {navLinks.map((link) => {
            const linkId = link.href.substring(1);
            const isActive = currentView === linkId;

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-5 py-3.5 rounded-xl text-lg font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-primary/5 text-primary border-l-4 border-accent pl-4"
                    : "text-primary/80 hover:bg-neutral-light hover:text-accent pl-5"
                }`}
              >
                {link.name}
              </a>
            );
          })}
          
          <div className="pt-6 border-t border-primary/10 mt-4 flex flex-col sm:flex-row gap-4">
            <a
              href="tel:+916353425545"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-primary/10 text-primary font-semibold text-sm hover:bg-neutral-light transition-all duration-300"
            >
              <Phone className="h-4 w-4 text-accent" />
              Call Support
            </a>
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold text-sm transition-all duration-300"
            >
              Get a Quote
              <ArrowUpRight className="h-4 w-4 text-accent" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
