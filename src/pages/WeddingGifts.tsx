import React from 'react';
import { Heart, Gift, Sparkles, Users, ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import weddingGiftsImg from "@/assets/wedding-gifts.jpg";

const WeddingGifts = () => {
  const weddingProducts = [
    {
      name: "Elegant Flower Arrangements",
      price: "₹1,199 - ₹3,999",
      description: "Beautiful floral gifts perfect for weddings",
      features: ["Fresh premium flowers", "Custom arrangements", "Wedding-themed packaging"]
    },
    {
      name: "Luxury Chocolate Collections",
      price: "₹1,499 - ₹4,999",
      description: "Premium chocolates for sweet celebrations",
      features: ["Artisan chocolates", "Wedding favor packaging", "Personalized messages"]
    },
    {
      name: "Wedding Hampers",
      price: "₹3,999 - ₹12,999",
      description: "Complete gift collections for the happy couple",
      features: ["Curated selections", "Elegant presentation", "Custom combinations"]
    },
    {
      name: "Perfume Gift Sets",
      price: "₹2,499 - ₹7,999",
      description: "Romantic fragrances for special occasions",
      features: ["Premium brands", "Couple gift sets", "Beautiful packaging"]
    }
  ];

  const occasions = [
    {
      icon: Heart,
      title: "For the Couple",
      description: "Celebrate their union with thoughtful gifts that reflect their love story"
    },
    {
      icon: Users,
      title: "Wedding Favors",
      description: "Memorable gifts for guests to take home as wedding keepsakes"
    },
    {
      icon: Sparkles,
      title: "Bridal Shower",
      description: "Special gifts to make the bride-to-be feel extra special"
    },
    {
      icon: Gift,
      title: "Anniversary Gifts",
      description: "Continue celebrating love with anniversary gift collections"
    }
  ];

  return (
      <div className="min-h-screen bg-background">
        <div className="pt-0">
          
          {/* Hero Section */}
      <section 
        className="pt-[16vh] pb-12 relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${weddingGiftsImg})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
              Wedding Gifts
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-body leading-relaxed mb-8">
              Celebrate Love with Thoughtful Wedding Gift Collections
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/products">
                  <Heart className="w-4 h-4 mr-2" />
                  Browse Wedding Gifts
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/customize">Customize Your Gift</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Wedding Occasions */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">
              Perfect for Every Wedding Occasion
            </h2>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto">
              From engagement parties to anniversary celebrations, we have the perfect gifts 
              for every moment of love.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {occasions.map((occasion, index) => (
              <div key={index} className="luxury-card p-6 text-center hover-lift">
                <occasion.icon className="w-12 h-12 text-pink-500 mx-auto mb-4" />
                <h3 className="text-xl font-display font-semibold text-primary mb-3">
                  {occasion.title}
                </h3>
                <p className="text-muted-foreground font-body text-sm">
                  {occasion.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wedding Product Collections */}
      <section className="py-16 bg-gradient-to-br from-accent/5 to-primary/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">
              Our Wedding Collections
            </h2>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto">
              Carefully selected gifts that capture the romance and joy of wedding celebrations
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {weddingProducts.map((product, index) => (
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
                      <CheckCircle className="w-4 h-4 text-pink-500 flex-shrink-0" />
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

      {/* Custom Wedding Solutions */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">
              Personalized Wedding Gifts
            </h2>
            <p className="text-xl text-muted-foreground font-body leading-relaxed mb-8">
              Make your wedding gifts extra special with personalization options. Add names, 
              dates, and custom messages to create unforgettable memories.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="luxury-card p-6 text-center">
                <h3 className="font-display font-semibold text-primary mb-2">Custom Engraving</h3>
                <p className="text-sm text-muted-foreground">Names, dates, and special messages</p>
              </div>
              <div className="luxury-card p-6 text-center">
                <h3 className="font-display font-semibold text-primary mb-2">Wedding Themes</h3>
                <p className="text-sm text-muted-foreground">Match your wedding color scheme</p>
              </div>
              <div className="luxury-card p-6 text-center">
                <h3 className="font-display font-semibold text-primary mb-2">Bulk Orders</h3>
                <p className="text-sm text-muted-foreground">Special pricing for wedding favors</p>
              </div>
            </div>
            <Button size="lg" asChild>
              <Link to="/customize">
                <Heart className="w-4 h-4 mr-2" />
                Create Custom Wedding Gift
              </Link>
            </Button>
          </div>
        </div>
        </section>
        </div>
      </div>
  );
};

export default WeddingGifts;