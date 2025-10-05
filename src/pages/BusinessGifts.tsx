import React from 'react';
import { Briefcase, Target, TrendingUp, Handshake, ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import businessGiftsImg from "@/assets/business-gifts.jpg";

const BusinessGifts = () => {
  const businessProducts = [
    {
      name: "Executive Gift Sets",
      price: "₹2,999 - ₹9,999",
      description: "Premium gift collections for business leaders and executives",
      features: ["Luxury presentation", "Professional branding", "High-value perception"]
    },
    {
      name: "Client Appreciation Gifts",
      price: "₹1,499 - ₹4,999",
      description: "Thoughtful gifts to show appreciation to valued clients",
      features: ["Personalized options", "Professional packaging", "Relationship building"]
    },
    {
      name: "Business Meeting Gifts",
      price: "₹899 - ₹2,999",
      description: "Appropriate gifts for business meetings and conferences",
      features: ["Portable packaging", "Cultural sensitivity", "Professional appeal"]
    },
    {
      name: "Partnership Celebration",
      price: "₹3,999 - ₹12,999",
      description: "Special gifts to celebrate new partnerships and deals",
      features: ["Premium selections", "Custom congratulations", "Milestone recognition"]
    }
  ];

  const businessValues = [
    {
      icon: Target,
      title: "Strategic Relationships",
      description: "Strengthen business relationships with meaningful gift gestures"
    },
    {
      icon: TrendingUp,
      title: "Business Growth",
      description: "Invest in gifts that contribute to long-term business success"
    },
    {
      icon: Handshake,
      title: "Trust Building",
      description: "Build trust and credibility with thoughtful business gifts"
    },
    {
      icon: Briefcase,
      title: "Professional Image",
      description: "Maintain a professional image with carefully selected gifts"
    }
  ];

  return (
      <div className="min-h-screen bg-background">
        <div className="pt-0">
          
          {/* Hero Section */}
      <section className="pt-[16vh] pb-12 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-primary mb-6">
              Business Gifts
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-body leading-relaxed mb-8">
              Professional Gift Solutions for Business Success
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/products">
                  <Briefcase className="w-4 h-4 mr-2" />
                  Browse Business Gifts
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/contact">Consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Business Values */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">
              The Power of Business Gifting
            </h2>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto">
              Business gifts are strategic investments that build relationships, express gratitude, 
              and create lasting positive impressions in the professional world.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {businessValues.map((value, index) => (
              <div key={index} className="luxury-card p-6 text-center hover-lift">
                <value.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-display font-semibold text-primary mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground font-body text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Product Collections */}
      <section className="py-16 bg-gradient-to-br from-accent/5 to-primary/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">
              Our Business Collections
            </h2>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto">
              Professional gift solutions tailored for different business scenarios and relationships
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {businessProducts.map((product, index) => (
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
                      <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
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

      {/* Business Consultation */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">
              Professional Gift Consultation
            </h2>
            <p className="text-xl text-muted-foreground font-body leading-relaxed mb-8">
              Not sure what gift is appropriate for your business situation? Our gift consultants 
              understand business etiquette and can recommend the perfect gifts for any professional scenario.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="luxury-card p-6 text-center">
                <h3 className="font-display font-semibold text-primary mb-2">Cultural Awareness</h3>
                <p className="text-sm text-muted-foreground">Gifts appropriate for different cultures</p>
              </div>
              <div className="luxury-card p-6 text-center">
                <h3 className="font-display font-semibold text-primary mb-2">Budget Planning</h3>
                <p className="text-sm text-muted-foreground">Cost-effective gift solutions</p>
              </div>
              <div className="luxury-card p-6 text-center">
                <h3 className="font-display font-semibold text-primary mb-2">Timing Advice</h3>
                <p className="text-sm text-muted-foreground">When and how to present gifts</p>
              </div>
            </div>
            <Button size="lg" asChild>
              <Link to="/contact">
                <Handshake className="w-4 h-4 mr-2" />
                Schedule Consultation
              </Link>
            </Button>
          </div>
        </div>
        </section>
        </div>
      </div>
  );
};

export default BusinessGifts;