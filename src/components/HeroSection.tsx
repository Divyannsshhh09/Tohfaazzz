import React from 'react';
import heroImage from '@/assets/hero-gift-hampers.jpg';
import { ChevronDown } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section id="home" className="relative h-[88vh] mt-[12vh] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Premium gift hampers by TOHFAAZZ"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50"></div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Tagline */}
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight">
            Gifts that speak,
            <br />
            <span className="text-primary-light">Memories that Stay.</span>
          </h2>

          {/* Subtitle */}
          <p className="text-lg md:text-xl lg:text-2xl text-white/90 font-body font-light max-w-2xl mx-auto leading-relaxed">
            Premium gift hampers crafted for corporate meetings, weddings, parties, and businesses.
            <br className="hidden md:block" />
            Where elegance meets perfection.
          </p>

          {/* Call to Action */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
            <Link to="/products">
              <Button size="lg" className="font-semibold px-8 py-4 text-lg">
                Explore Collections
              </Button>
            </Link>
            <Link to="/customize">
              <Button variant="outline" size="lg" className="font-semibold px-8 py-4 text-lg bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white hover:text-primary">
                Customize Your Gift
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-white/70 hover:text-white transition-colors duration-300" size={32} />
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse"></div>
    </section>
  );
};

export default HeroSection;