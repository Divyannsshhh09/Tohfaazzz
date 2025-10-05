import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import GreenLogo from "../images/green tohfaazz Logo T.png"; // ✅ Apne component ke path ke hisaab se adjust karo

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Customize Your Gift', href: '/products' },
  { name: 'Products', href: '/products' },
  { name: 'About Us', href: '/about' },   // 👈 Contact Us ke just pehle
  { name: 'Contact Us', href: '/contact' },
];


  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[12vh] transition-all duration-500 ${
          isScrolled ? 'bg-primary/95 backdrop-blur-md shadow-royal' : 'bg-primary'
        }`}
      >
        <div className="container mx-auto h-full flex items-center justify-between px-6 relative">
          {/* Logo - Always Left */}
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white overflow-hidden">
              <img
                src={GreenLogo}
                alt="Tohfaazz Logo"
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </div>

            {/* Brand Name - Left on desktop, hidden on mobile/tablet */}
            <h1 className="hidden lg:block text-primary-foreground font-display font-semibold text-xl lg:text-2xl">
              <span>TOHFAAZZ</span>
              <span className="ml-2 text-lg">| तोहफ़ाज़</span>
            </h1>
          </div>

          {/* Brand Name - Center on mobile/tablet only */}
          <div className="lg:hidden absolute left-1/2 transform -translate-x-1/2">
            <h1 className="text-primary-foreground font-display font-semibold text-xs sm:text-sm md:text-base text-center whitespace-nowrap">
              <span>TOHFAAZZ | तोहफ़ाज़</span>
            </h1>
          </div>

          {/* Desktop Navigation - Right */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navigation.map((item) =>
              item.href.startsWith('#') ? (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-primary-foreground hover:text-primary-light font-body font-medium transition-colors duration-300 relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-light transition-all duration-300 group-hover:w-full"></span>
                </a>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-primary-foreground hover:text-primary-light font-body font-medium transition-colors duration-300 relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-light transition-all duration-300 group-hover:w-full"></span>
                </Link>
              )
            )}
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              className="text-primary-foreground hover:text-primary-light transition-colors duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation - Glassmorphism */}
        <div
          className={`lg:hidden absolute top-full left-0 right-0 glass-green-dark border-t border-primary/20 transition-all duration-500 ${
            isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
        >
          <nav className="container mx-auto px-6 py-8 space-y-6">
            {navigation.map((item) =>
              item.href.startsWith('#') ? (
                <a
                  key={item.name}
                  href={item.href}
                  className="block text-white hover:text-primary-light font-body font-medium text-lg transition-colors duration-300 py-2 px-4 rounded-lg hover:bg-white/10"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  className="block text-white hover:text-primary-light font-body font-medium text-lg transition-colors duration-300 py-2 px-4 rounded-lg hover:bg-white/10"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              )
            )}
          </nav>
        </div>
      </header>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919131871919"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-600 text-white rounded-full p-3 md:p-4 shadow-royal hover-lift transition-all duration-300"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle size={20} className="md:w-6 md:h-6" />
      </a>
    </>
  );
};

export default Header;
