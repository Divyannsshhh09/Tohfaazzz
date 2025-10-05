import React from 'react';
import { Gift, Heart, Star, Shield, Users, Trophy } from 'lucide-react';

const AboutUs = () => {
  const values = [
    {
      icon: Heart,
      title: "Passion for Excellence",
      description: "Every hamper is crafted with love and attention to detail, ensuring your gifts create unforgettable moments."
    },
    {
      icon: Shield,
      title: "Trust & Reliability",
      description: "Building lasting relationships through consistent quality and timely delivery that exceeds expectations."
    },
    {
      icon: Users,
      title: "Customer-Centric Approach",
      description: "Your vision becomes our mission. We listen, understand, and deliver exactly what your heart desires."
    },
    {
      icon: Trophy,
      title: "Premium Quality",
      description: "Only the finest products make it into our hampers, curated for those who appreciate life's finer things."
    }
  ];

  const reasons = [
    "Handpicked premium products from trusted suppliers",
    "Customizable gift solutions for every occasion",
    "Elegant packaging that speaks luxury",
    "Nationwide delivery with careful handling",
    "24/7 customer support for seamless experience",
    "Corporate partnerships with leading brands"
  ];

  return (
      <div className="min-h-screen bg-background">
        <div className="pt-0">
          
          {/* Hero Section */}
      <section className="pt-[16vh] pb-20 bg-gradient-to-br from-primary/5 to-accent/10">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-primary mb-6">
              Our Story
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-body leading-relaxed">
              Where Every Gift Tells a Story of Love, Care, and Celebration
            </p>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">
                  The TOHFAAZZ Journey
                </h2>
                <div className="space-y-6 text-muted-foreground font-body leading-relaxed">
                  <p>
                    Born from a simple belief that every moment of joy deserves to be celebrated with thoughtful gifts, 
                    TOHFAAZZ began as a passion project to bring premium gifting experiences to your doorstep.
                  </p>
                  <p>
                    What started as a small venture has grown into a trusted name in luxury gift hampers, serving 
                    thousands of satisfied customers across India. Our journey is built on the foundation of quality, 
                    trust, and the joy we bring to special occasions.
                  </p>
                  <p>
                    Today, TOHFAAZZ stands as your premium gifting partner, whether it's corporate meetings, 
                    weddings, parties, or business celebrations. Every hamper we create carries our commitment 
                    to excellence and your emotions.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="luxury-card p-8 text-center">
                  <Gift className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-2xl font-display font-semibold text-primary mb-4">
                    Premium Gifting Since 2020
                  </h3>
                  <div className="grid grid-cols-2 gap-6 text-center">
                    <div>
                      <div className="text-3xl font-bold text-primary">10</div>
                      <div className="text-sm text-muted-foreground">Happy Customers</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-primary">50</div>
                      <div className="text-sm text-muted-foreground">Gifts Delivered</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-primary">500</div>
                      <div className="text-sm text-muted-foreground">Product Varieties</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-primary">10</div>
                      <div className="text-sm text-muted-foreground">Cities Served</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-br from-accent/5 to-primary/5">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16">
              <div className="luxury-card p-8">
                <Star className="w-12 h-12 text-primary mb-6" />
                <h3 className="text-2xl md:text-3xl font-display font-bold text-primary mb-6">
                  Our Mission
                </h3>
                <p className="text-muted-foreground font-body leading-relaxed">
                  To transform ordinary moments into extraordinary memories through thoughtfully curated 
                  gift hampers that reflect the depth of your emotions and strengthen bonds between hearts. 
                  We strive to be India's most trusted premium gifting partner.
                </p>
              </div>
              
              <div className="luxury-card p-8">
                <Trophy className="w-12 h-12 text-primary mb-6" />
                <h3 className="text-2xl md:text-3xl font-display font-bold text-primary mb-6">
                  Our Vision
                </h3>
                <p className="text-muted-foreground font-body leading-relaxed">
                  To become the global leader in premium gift hamper solutions, setting new standards 
                  in quality, customization, and customer experience. We envision a world where every 
                  celebration is elevated by the perfect gift that speaks from the heart.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">
                Our Core Values
              </h2>
              <p className="text-xl text-muted-foreground font-body">
                The principles that guide every decision we make
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="luxury-card p-6 text-center hover-lift">
                  <value.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h4 className="text-xl font-display font-semibold text-primary mb-3">
                    {value.title}
                  </h4>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/10">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">
                Why Choose TOHFAAZZ?
              </h2>
              <p className="text-xl text-muted-foreground font-body">
                What makes us your perfect gifting partner
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {reasons.map((reason, index) => (
                <div key={index} className="flex items-center space-x-4 luxury-card p-4 hover-lift">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-foreground font-bold text-sm">{index + 1}</span>
                  </div>
                  <p className="text-muted-foreground font-body">{reason}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Building */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-8">
              Trusted by Thousands
            </h2>
            <p className="text-xl text-muted-foreground font-body leading-relaxed mb-12">
              From intimate family celebrations to grand corporate events, TOHFAAZZ has been the 
              preferred choice for discerning customers who value quality, elegance, and reliability. 
              Our commitment to excellence has earned us the trust of leading businesses and families across India.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="luxury-card p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">4.9★</div>
                <div className="text-muted-foreground font-body">Customer Rating</div>
              </div>
              <div className="luxury-card p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">99%</div>
                <div className="text-muted-foreground font-body">On-Time Delivery</div>
              </div>
              <div className="luxury-card p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                <div className="text-muted-foreground font-body">Customer Support</div>
              </div>
            </div>
          </div>
        </div>
        </section>
        </div>
      </div>
  );
};

export default AboutUs;