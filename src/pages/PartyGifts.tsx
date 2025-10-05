import React from 'react';
import { PartyPopper, Cake, Music, Star, ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import partyGiftsImg from "@/assets/party-gifts.jpg";

const PartyGifts = () => {
  const partyProducts = [
    {
      name: "Celebration Hampers",
      price: "₹2,499 - ₹8,999",
      description: "Complete party gift collections for any celebration",
      features: ["Festive packaging", "Mix of treats", "Party-ready presentation"]
    },
    {
      name: "Gourmet Chocolates",
      price: "₹999 - ₹3,999",
      description: "Premium chocolates perfect for party sharing",
      features: ["Assorted flavors", "Party-size portions", "Elegant display boxes"]
    },
    {
      name: "Party Favor Sets",
      price: "₹599 - ₹1,999",
      description: "Small gifts perfect as party favors or return gifts",
      features: ["Bulk packaging options", "Custom labels available", "Age-appropriate selections"]
    },
    {
      name: "Themed Gift Boxes",
      price: "₹1,799 - ₹5,999",
      description: "Specially curated gifts for specific party themes",
      features: ["Birthday themes", "Festival collections", "Seasonal selections"]
    }
  ];

  const partyTypes = [
    {
      icon: Cake,
      title: "Birthday Parties",
      description: "Make birthdays extra special with thoughtfully chosen gifts"
    },
    {
      icon: PartyPopper,
      title: "Celebration Events",
      description: "Perfect gifts for graduations, promotions, and achievements"
    },
    {
      icon: Music,
      title: "Festival Parties",
      description: "Seasonal and festival-themed gifts for cultural celebrations"
    },
    {
      icon: Star,
      title: "Special Occasions",
      description: "Unique gifts for anniversaries, housewarmings, and more"
    }
  ];

  return (
      <div className="min-h-screen bg-background">
        <div className="pt-0">
          
          {/* Hero Section */}
      <section 
        className="pt-[16vh] pb-12 relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${partyGiftsImg})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
              Party Gifts
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-body leading-relaxed mb-8">
              Make Every Celebration Memorable with Perfect Party Gifts
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/products">
                  <PartyPopper className="w-4 h-4 mr-2" />
                  Browse Party Gifts
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/customize">Plan Your Party Gifts</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Party Types */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">
              Perfect for Every Celebration
            </h2>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto">
              Whether it's a birthday bash, festival celebration, or special milestone, 
              we have the perfect gifts to make every party memorable.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partyTypes.map((party, index) => (
              <div key={index} className="luxury-card p-6 text-center hover-lift">
                <party.icon className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h3 className="text-xl font-display font-semibold text-primary mb-3">
                  {party.title}
                </h3>
                <p className="text-muted-foreground font-body text-sm">
                  {party.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Party Product Collections */}
      <section className="py-16 bg-gradient-to-br from-accent/5 to-primary/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">
              Our Party Collections
            </h2>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto">
              Curated gift collections designed to bring joy and excitement to every celebration
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {partyProducts.map((product, index) => (
              <div key={index} className="luxury-card p-8 hover-lift">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-display font-semibold text-primary">
                    {product.name}
                  </h3>
                  <span className="text-lg font-bold text-primary">
                    {product.price}
                  </span>
                </div>
                
                <p className="text-muted-foreground font-body mb-6">
                  {product.description}
                </p>
                
                <div className="space-y-2 mb-6">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground font-body">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Button className="w-full" asChild>
                  <Link to="/products">
                    View Collection
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Party Planning Tips */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">
              Party Gift Planning Made Easy
            </h2>
            <p className="text-xl text-muted-foreground font-body leading-relaxed mb-8">
              Let us help you plan the perfect party gifts. From return gifts to surprise hampers, 
              we make party planning stress-free and memorable.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="luxury-card p-6 text-center">
                <h3 className="font-display font-semibold text-primary mb-2">Bulk Discounts</h3>
                <p className="text-sm text-muted-foreground">Special pricing for large party orders</p>
              </div>
              <div className="luxury-card p-6 text-center">
                <h3 className="font-display font-semibold text-primary mb-2">Custom Themes</h3>
                <p className="text-sm text-muted-foreground">Match your party's color and theme</p>
              </div>
              <div className="luxury-card p-6 text-center">
                <h3 className="font-display font-semibold text-primary mb-2">Quick Delivery</h3>
                <p className="text-sm text-muted-foreground">Fast delivery for last-minute parties</p>
              </div>
            </div>
            <Button size="lg" asChild>
              <Link to="/contact">
                <PartyPopper className="w-4 h-4 mr-2" />
                Plan Your Party Gifts
              </Link>
            </Button>
          </div>
        </div>
        </section>
        </div>
      </div>
  );
};

export default PartyGifts;