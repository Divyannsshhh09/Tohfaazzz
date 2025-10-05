import React from 'react';
import { Building2, Users, Award, Star, ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import { useCart } from "@/contexts/CartContext";
import { Plus, Minus } from 'lucide-react';
import corporateGiftsImg from "@/assets/corporate-gifts.jpg";

const CorporateGifts = () => {
  const { addToCart, state, updateQuantity } = useCart();

  const getItemInCart = (productId: number) => {
    return state.items.find(item => item.id === productId);
  };

  const hamperProducts = [
    {
      id: 301,
      name: "Executive Corporate Hamper",
      price: 4999,
      image: "/src/assets/products/hampers-1.jpg",
      category: "Corporate Hampers",
      rating: "4.8",
      reviews: 120,
      description: "Premium hamper with executive pen set, leather diary, and gourmet treats"
    },
    {
      id: 302,
      name: "Corporate Luxury Collection",
      price: 7999,
      image: "/src/assets/products/hampers-1.jpg",
      category: "Corporate Hampers",
      rating: "4.9",
      reviews: 95,
      description: "Deluxe corporate gift with branded items, premium chocolates, and wine"
    },
    {
      id: 303,
      name: "Professional Gift Basket",
      price: 3999,
      image: "/src/assets/products/hampers-1.jpg",
      category: "Corporate Hampers",
      rating: "4.7",
      reviews: 180,
      description: "Complete corporate gift with tech accessories and gourmet selections"
    },
    {
      id: 304,
      name: "Business Partner Hamper",
      price: 9999,
      image: "/src/assets/products/hampers-1.jpg",
      category: "Corporate Hampers",
      rating: "5.0",
      reviews: 65,
      description: "Ultimate corporate gift for business partners and key clients"
    }
  ];

  const corporateProducts = [
    {
      name: "Executive Pen Sets",
      price: "₹1,299 - ₹2,499",
      description: "Premium writing instruments for corporate gifting",
      features: ["Engraved logo option", "Luxury packaging", "Bulk discounts available"]
    },
    {
      name: "Corporate Hampers",
      price: "₹2,999 - ₹9,999",
      description: "Curated gift collections for business occasions",
      features: ["Customizable contents", "Professional presentation", "Volume pricing"]
    },
    {
      name: "Tech Accessories",
      price: "₹899 - ₹1,899",
      description: "Premium pendrives and tech gifts",
      features: ["Custom branding", "High-quality materials", "Corporate warranty"]
    },
    {
      name: "Leather Goods",
      price: "₹1,199 - ₹3,499",
      description: "Executive diaries, portfolios, and accessories",
      features: ["Genuine leather", "Embossing options", "Gift wrapping included"]
    }
  ];

  const benefits = [
    {
      icon: Building2,
      title: "Professional Image",
      description: "Enhance your corporate reputation with thoughtfully selected gifts"
    },
    {
      icon: Users,
      title: "Employee Appreciation",
      description: "Show appreciation to your team with meaningful gifts"
    },
    {
      icon: Award,
      title: "Client Relations",
      description: "Strengthen business relationships with premium corporate gifts"
    },
    {
      icon: Star,
      title: "Custom Branding",
      description: "Add your company logo and branding to create lasting impressions"
    }
  ];

  return (
      <div className="min-h-screen bg-background">
        <div className="pt-0">
          
          {/* Hero Section */}
      <section 
        className="pt-[16vh] pb-12 relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${corporateGiftsImg})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
              Corporate Gifts
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-body leading-relaxed mb-8">
              Professional Gift Solutions for Business Excellence
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/products">
                  <ArrowRight className="w-4 h-4 mr-2" />
                  Browse Products
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/contact">Get Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Corporate Gifts */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">
              Why Corporate Gifting Matters
            </h2>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto">
              Corporate gifts are more than just presents – they're investments in relationships, 
              team morale, and your company's professional image.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="luxury-card p-6 text-center hover-lift">
                <benefit.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-display font-semibold text-primary mb-3">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground font-body text-sm">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Hampers */}
      <section className="py-16 bg-gradient-to-br from-accent/5 to-primary/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">
              Corporate Gift Hampers
            </h2>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto">
              Specially curated hampers designed for corporate gifting needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {hamperProducts.map((product) => {
              const cartItem = getItemInCart(product.id);
              return (
                <div key={product.id} className="luxury-card overflow-hidden hover-lift group">
                  <div className="aspect-square overflow-hidden bg-accent/10">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-semibold text-primary text-sm mb-2 line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="text-lg font-bold text-primary">
                        ₹{product.price.toLocaleString()}
                      </p>
                      {cartItem ? (
                        <div className="flex items-center space-x-1">
                          <button
                            onClick={() => updateQuantity(product.id, cartItem.quantity - 1)}
                            className="w-5 h-5 rounded bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-medium text-xs min-w-[1.5rem] text-center">
                            {cartItem.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(product.id, cartItem.quantity + 1)}
                            className="w-5 h-5 rounded bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => addToCart(product)}
                          className="bg-primary hover:bg-primary/90 text-primary-foreground px-2 py-1 text-xs rounded transition-colors"
                        >
                          Add
                        </button>
                      )}
                    </div>
                    <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                      <span>★ {product.rating}</span>
                      <span>({product.reviews})</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Corporate Product Categories */}
      <section className="py-16 bg-gradient-to-br from-accent/5 to-primary/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">
              Our Corporate Collections
            </h2>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto">
              Carefully curated gift categories designed specifically for corporate needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {corporateProducts.map((product, index) => (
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
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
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

      {/* Custom Solutions */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">
              Custom Corporate Solutions
            </h2>
            <p className="text-xl text-muted-foreground font-body leading-relaxed mb-8">
              Need something specific? We create custom corporate gift solutions tailored to your 
              company's unique needs, budget, and branding requirements.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="luxury-card p-6 text-center">
                <h3 className="font-display font-semibold text-primary mb-2">Bulk Orders</h3>
                <p className="text-sm text-muted-foreground">Volume discounts for large orders</p>
              </div>
              <div className="luxury-card p-6 text-center">
                <h3 className="font-display font-semibold text-primary mb-2">Custom Branding</h3>
                <p className="text-sm text-muted-foreground">Logo engraving and custom packaging</p>
              </div>
              <div className="luxury-card p-6 text-center">
                <h3 className="font-display font-semibold text-primary mb-2">Dedicated Support</h3>
                <p className="text-sm text-muted-foreground">Personal account manager</p>
              </div>
            </div>
            <Button size="lg" asChild>
              <Link to="/contact">
                Get Custom Quote
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
        </section>
        </div>
      </div>
  );
};

export default CorporateGifts;