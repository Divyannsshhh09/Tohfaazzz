import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import corporateImg from '@/assets/corporate-gifts.jpg';
import weddingImg from '@/assets/wedding-gifts.jpg';
import partyImg from '@/assets/party-gifts.jpg';
import businessImg from '@/assets/business-gifts.jpg';

interface Category {
  id: string;
  title: string;
  description: string;
  image: string;
  gradient: string;
}

const ServiceCategories = () => {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const categories: Category[] = [
    {
      id: 'corporate',
      title: 'Corporate',
      description: 'Professional gift hampers for corporate events, meetings, and business relationships.',
      image: corporateImg,
      gradient: 'from-royal/80 to-primary/60'
    },
    {
      id: 'wedding', // ✅ fixed
      title: 'Weddings',
      description: 'Elegant wedding favors and gift collections to celebrate your special day.',
      image: weddingImg,
      gradient: 'from-pink-500/80 to-rose-400/60'
    },
    {
      id: 'party', // ✅ fixed
      title: 'Parties',
      description: 'Festive gift hampers perfect for celebrations, birthdays, and special occasions.',
      image: partyImg,
      gradient: 'from-purple-500/80 to-indigo-400/60'
    },
    {
      id: 'festive',
      title: 'Festive',
      description: 'Premium business gifts for clients, partners, and professional relationships.',
      image: businessImg,
      gradient: 'from-blue-500/80 to-cyan-400/60'
    }
  ];

  return (
    <section id="services" className="py-20 bg-luxury">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-6">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold royal-text">
            Our Gift Collections
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-body max-w-3xl mx-auto leading-relaxed">
            Discover our curated collections designed for every special occasion.
            Each hamper is thoughtfully crafted to create lasting memories.
          </p>
        </div>

        {/* Interactive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 max-w-7xl mx-auto">
          {categories.map((category) => {
            const isHovered = hoveredCategory === category.id;
            const isOtherHovered = hoveredCategory && hoveredCategory !== category.id;
            
            return (
              <Link
                key={category.id}
                to={`/${category.id}-gifts`}
                className={`relative group cursor-pointer transition-all duration-700 ease-out ${
                  isHovered 
                    ? 'lg:scale-110 lg:z-10' 
                    : isOtherHovered 
                    ? 'lg:scale-95 lg:opacity-70' 
                    : 'lg:scale-100'
                } hover:scale-105 lg:hover:scale-110 block`}
                onMouseEnter={() => setHoveredCategory(category.id)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                {/* Card Container */}
                <div className="relative h-80 lg:h-96 rounded-2xl overflow-hidden luxury-shadow hover:shadow-hover transition-all duration-700">
                  {/* Background Image */}
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} transition-opacity duration-500 group-hover:opacity-90`}></div>
                  
                  {/* Content */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                    <div className="space-y-3 transform transition-all duration-500 group-hover:translate-y-0 translate-y-2">
                      <h3 className="text-2xl md:text-3xl font-display font-bold leading-tight">
                        {category.title}
                      </h3>
                      <p className={`font-body text-sm md:text-base leading-relaxed transition-all duration-500 ${
                        isHovered ? 'opacity-100 max-h-20' : 'opacity-0 lg:opacity-100 max-h-0 lg:max-h-20'
                      }`}>
                        {category.description}
                      </p>
                      
                      {/* Call to Action */}
                      <div className="flex items-center space-x-2 pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <span className="text-sm font-semibold font-body">Explore Collection</span>
                        <ChevronRight 
                          size={16} 
                          className="transform transition-transform duration-300 group-hover:translate-x-1" 
                        />
                      </div>
                    </div>
                  </div>

                  {/* Hover Border Effect */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-white/0 group-hover:border-white/30 transition-all duration-500"></div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <Link to="/products">
            <Button size="lg" className="font-semibold px-10 py-4 text-lg">
              View All Collections
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServiceCategories;
