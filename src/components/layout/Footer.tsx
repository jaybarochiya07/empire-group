import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-primary-dark text-white pt-16 pb-8 border-t border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <a href="#home" className="flex items-center gap-1.5">
              <span className="font-serif text-2xl font-semibold tracking-wide text-white">
                EMPIRE
              </span>
              <span className="font-sans text-xl font-light tracking-widest text-accent">
                GROUP
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent"></span>
            </a>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              Connecting trusted Indian agricultural products with international markets, delivering quality and reliability worldwide.
            </p>
            <div className="mt-2 text-xs text-white/50">
              ESTD. 2026 | Bangalore, Karnataka, India
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-serif text-lg font-medium text-accent mb-6 relative inline-block after:absolute after:w-8 after:h-0.5 after:bg-accent after:bottom-[-6px] after:left-0">
              Company
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-white/75 hover:text-accent transition-colors duration-300 text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="#products" className="text-white/75 hover:text-accent transition-colors duration-300 text-sm">
                  Products
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white/75 hover:text-accent transition-colors duration-300 text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Business Links */}
          <div>
            <h4 className="font-serif text-lg font-medium text-accent mb-6 relative inline-block after:absolute after:w-8 after:h-0.5 after:bg-accent after:bottom-[-6px] after:left-0">
              Business
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#contact" className="text-white/75 hover:text-accent transition-colors duration-300 text-sm">
                  Export Process
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white/75 hover:text-accent transition-colors duration-300 text-sm">
                  Request a Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-serif text-lg font-medium text-accent mb-6 relative inline-block after:absolute after:w-8 after:h-0.5 after:bg-accent after:bottom-[-6px] after:left-0">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-white/75 text-sm leading-relaxed">
                  Empire Chambers, M.G. Road, Bangalore, Karnataka 560001, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-accent shrink-0" />
                <a href="tel:+916353425545" className="text-white/75 hover:text-accent transition-colors duration-300 text-sm">
                  +91 63534 25545
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent shrink-0" />
                <a href="mailto:jaybarochiya07@gmail.com" className="text-white/75 hover:text-accent transition-colors duration-300 text-sm">
                  jaybarochiya07@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-xs text-center sm:text-left">
            &copy; 2026 Empire Group. All Rights Reserved. Designed with commitment to quality.
          </p>
          <button
            onClick={scrollToTop}
            className="p-3 bg-primary hover:bg-accent hover:text-primary transition-all duration-300 rounded-full group border border-white/15"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-4 w-4 text-white group-hover:text-primary transition-colors duration-300" />
          </button>
        </div>
      </div>
    </footer>
  );
}
