import React, { useState, useEffect, useRef } from "react";
import { Sparkles, PhoneCall, Menu, X, MessageCircle } from "lucide-react";

export const TopNavigation = () => {
    const [scrolled, setScrolled] = useState(false);
  const [scrollDirection, setScrollDirection] = useState('up');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  const whatsappLink = "https://wa.me/+2349072027229";

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      // Detect scroll direction
      if (currentY > lastScrollY.current && currentY > 50) {
        setScrollDirection('down');
      } else if (currentY < lastScrollY.current) {
        setScrollDirection('up');
      }

      lastScrollY.current = currentY;
      setScrolled(currentY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav 
      className={`fixed w-screen z-50 transition-all duration-300 overflow-hidden ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg' 
          : 'bg-transparent'
      } ${
        scrollDirection === 'down' && scrolled 
          ? '-translate-y-full' 
          : 'translate-y-0'
      }
      
   
      
      
      `}
      // style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="/" className="flex items-center gap-2">
            <Sparkles className={`w-6 h-6 ${scrolled ? 'text-teal-700' : 'text-amber-400'}`} />
            <span className={`text-xl font-bold tracking-tight ${scrolled ? 'text-teal-900' : 'text-white'}`}>
              JJCapital
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {[
              { label: "About", id: "about" },
              { label: "Services", id: "services" },
              { label: "Menu", id: "menu" },
              { label: "Reviews", id: "reviews" },
              { label: "Location", id: "location" },
              { label: "FAQ", id: "faq" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-sm font-medium transition-colors ${
                  scrolled ? 'text-gray-600 hover:text-teal-700' : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 bg-teal-700 hover:bg-teal-800 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:shadow-lg"
          >
            <PhoneCall className="w-4 h-4" />
            Book Now
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-all duration-300 ${
              scrolled 
                ? 'text-gray-800 hover:bg-gray-100' 
                : 'text-white bg-black/30 backdrop-blur-sm hover:bg-black/50'
            }`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl">
          <div className="px-4 py-4 space-y-2">
            {["About", "Services", "Menu", "Reviews", "Location", "FAQ"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-teal-50 hover:text-teal-700 rounded-lg font-medium transition-colors"
              >
                {item}
              </button>
            ))}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-teal-700 text-white px-5 py-3 rounded-full font-semibold mt-4"
            >
              <PhoneCall className="w-4 h-4" />
              Book via WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default TopNavigation;