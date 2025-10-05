import React from 'react';
import { Instagram, Facebook, Linkedin, Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Products', href: '/products' },
    { name: 'Customize Your Gift', href: '/products' },
    { name: 'Contact Us', href: '/contact' },
  ];

  const socialLinks = [
    { icon: Instagram, href: 'https://www.instagram.com/tohfaazz?igsh=MXN6bDhyMDlpOXI4OA==', label: 'Instagram' },
    { icon: Facebook, href: 'https://www.facebook.com/share/1BD3M3JykS/', label: 'Facebook' },
    {
      icon: Linkedin, href: 'https://www.linkedin.com/posts/tohfaazz_this-article-highlights-the-importance-of-activity-7374709354744328192-il_e?utm_source=share&utm_medium=member_android&rcm=ACoAAEc2OtoBiCr13zq2X758g0YgdWDh-9wkVYY',
      label: 'LinkedIn'
    },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1 space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-display font-bold">
                TOHFAAZZ | तोहफ़ाज़
              </h3>
              <p className="text-primary-light font-body text-sm leading-relaxed">
                Premium gift hampers crafted with love for corporate meetings, weddings, parties, and businesses.
                Where elegance meets perfection.
              </p>
            </div>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-primary-light/10 hover:bg-primary-light/20 rounded-full flex items-center justify-center transition-all duration-300 hover-lift"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-display font-semibold text-primary-light">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/80 hover:text-primary-light font-body text-sm transition-colors duration-300 relative group"
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-light transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="text-lg font-display font-semibold text-primary-light">
              Our Services
            </h4>
            <ul className="space-y-3 text-primary-foreground/80 font-body text-sm">
              <li><Link to="/products" className="hover:text-primary-light transition-colors">Corporate Gift Hampers</Link></li>
              <li><Link to="/products" className="hover:text-primary-light transition-colors">Wedding Favor Collections</Link></li>
              <li><Link to="/products" className="hover:text-primary-light transition-colors">Party Celebration Gifts</Link></li>
              <li><Link to="/products" className="hover:text-primary-light transition-colors">Business Premium Gifts</Link></li>
              <li><Link to="/products" className="hover:text-primary-light transition-colors">Custom Gift Solutions</Link></li>
              <li><Link to="/products" className="hover:text-primary-light transition-colors">Personalized Packaging</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-display font-semibold text-primary-light">
              Contact Info
            </h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone size={16} className="text-primary-light mt-1 flex-shrink-0" />
                <div>
                  <p className="text-primary-foreground/80 font-body text-sm">+91 9131871919</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail size={16} className="text-primary-light mt-1 flex-shrink-0" />
                <div>
                  <p className="text-primary-foreground/80 font-body text-sm">tohfaazzz@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={16} className="text-primary-light mt-1 flex-shrink-0" />
                <div>
                  <p className="text-primary-foreground/80 font-body text-sm leading-relaxed">
                    TOHFAAZZ , New Palasia , Indore<br />
                    India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-light/20 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-primary-foreground/60 font-body text-sm text-center md:text-left">
              © 2025 TOHFAAZZ. All rights reserved. Crafted with excellence for premium gifting experiences.
            </p>
            <div className="flex items-center space-x-6 text-primary-foreground/60 font-body text-sm">
              <Link to="/privacy-policy" className="hover:text-primary-light transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link to="/terms-of-service" className="hover:text-primary-light transition-colors duration-300">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;