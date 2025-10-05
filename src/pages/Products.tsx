import React, { useState } from 'react';
import { useCart } from "@/contexts/CartContext";
import { Search, Grid3X3, List, ShoppingCart, Plus, Minus, AlertCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";
import type { Product } from "@/contexts/CartContext";

// Import product images
import chocolatesImg from "@/assets/products/chocolates-1.jpg";
import flowersImg from "@/assets/products/flowers-1.jpg";
import diariesImg from "@/assets/products/diaries-1.jpg";
import pensImg from "@/assets/products/pens-1.jpg";
import perfumesImg from "@/assets/products/perfumes-1.jpg";
import pendrivesImg from "@/assets/products/pendrives-1.jpg";
import hampersImg from "@/assets/products/hampers-1.jpg";
import Corporate4 from "@/images/Corporate 4.jpg";
import DiwaliImage from "@/images/Diwali.jpg";
import Well from "@/images/Well.jpg";
import Festive from "@/images/Festive.jpg";
import Toffee from "@/images/Toffee.jpg";
import ScentedCandle from "@/images/Scented Candle.jpg";
import QuoteFrame from "@/images/Quote Frame.jpg";
import Notebook from "@/images/Notebook.jpg";
import Mug from "@/images/Mug.jpg";
import Floral from "@/images/Floral.jpg";
import DChocolate from "@/images/Dchocolate.jpg";
import Dark from "@/images/Dark.jpg";
import CeramicMug from "@/images/Ceramic Mug.jpg";



const Products = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const { state, addToCart, removeFromCart, updateQuantity } = useCart();
  const { toast } = useToast();

  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);

  // Product categories
  const categories = [
    'All Products', 'Chocolates', 'Flowers', 'Diaries', 'Pens', 'Perfumes',
    'Pendrives', 'Hampers', 'Corporate Gifts', 'Wedding Favors', 'Party Gifts'
  ];

  const [selectedCategory, setSelectedCategory] = useState('All Products');

  // ✅ Manual Product List
  const products: Product[] = [
  {
    id: 1,
    name: "Corporate Gift Hamper",
    category: "Corporate Gifts",
    price: 799,
    image: Corporate4,
    rating: "4.6",
    reviews: 20,
  },
  {
    id: 2,
    name: "The Ultimate Diwali Gift Hamper",
    category: "Hampers",
    price: 1299,
    image: DiwaliImage,
    rating: "4.7",
    reviews: 21,
  },
  {
    id: 3,
    name: "Wellness & Warmth Gift Box",
    category: "Hampers",
    price: 1099,
    image: Well,
    rating: "4.8",
    reviews: 18,
  },
  {
    id: 4,
    name: "Festive Dry Fruit and Chocolate Hamper",
    category: "Festive",
    price: 899,
    image: Festive,
    rating: "4.4",
    reviews: 28,
  },
  // {
  //   id: 5,
  //   name: "The Professional Choice",
  //   category: "Corporate Gifts",
  //   price: 1299,
  //   image: flowersImg,
  //   rating: "4.5",
  //   reviews: 95,
  // },
  // {
  //   id: 6,
  //   name: "Mixed Seasonal Flowers",
  //   category: "Flowers",
  //   price: 999,
  //   image: flowersImg,
  //   rating: "4.6",
  //   reviews: 130,
  // },
  // {
  //   id: 7,
  //   name: "Ferrero Rocher",
  //   category: "Chocolates",
  //   price: 199,
  //   image: Toffee,
  //   rating: "4.7",
  //   reviews: 142,
  // },
  // {
  //   id: 8,
  //   name: "Leather Diary Collection",
  //   category: "Diaries",
  //   price: 199,
  //   image: ScentedCandle,
  //   rating: "4.6",
  //   reviews: 80,
  // },
  // {
  //   id: 9,
  //   name: "Premium Engraved Diary",
  //   category: "Diaries",
  //   price: 1099,
  //   image: QuoteFrame,
  //   rating: "4.8",
  //   reviews: 60,
  // },
  // {
  //   id: 10,
  //   name: "Engraved Pen Set",
  //   category: "Pens",
  //   price: 799,
  //   image: Notebook,
  //   rating: "4.5",
  //   reviews: 98,
  // },
  // {
  //   id: 11,
  //   name: "Luxury Gold Pen",
  //   category: "Pens",
  //   price: 1299,
  //   image: Mug,
  //   rating: "4.7",
  //   reviews: 150,
  // },
  // {
  //   id: 12,
  //   name: "Floral Decorative Plate",
  //   category: "",
  //   price: 999,
  //   image: Floral,
  //   rating: "4.6",
  //   reviews: 75,
  // },
  // {
  //   id: 13,
  //   name: "Decorative Chocolate Flower Jar",
  //   category: "Chocolate",
  //   price: 2499,
  //   image: DChocolate,
  //   rating: "4.8",
  //   reviews: 210,
  // },
  // {
  //   id: 14,
  //   name: "Strawberry Dark Chocolate",
  //   category: "Chocolates",
  //   price: 2999,
  //   image: Dark,
  //   rating: "4.9",
  //   reviews: 170,
  // },
  // {
  //   id: 15,
  //   name: "Premium Black Ceramic Mug",
  //   category: "",
  //   price: 1599,
  //   image: CeramicMug,
  //   rating: "4.5",
  //   reviews: 140,
  // },
  // {
  //   id: 16,
  //   name: "Corporate Pendrive Collection",
  //   category: "Pendrives",
  //   price: 1199,
  //   image: pendrivesImg,
  //   rating: "4.3",
  //   reviews: 67,
  // },
  // {
  //   id: 17,
  //   name: "Wooden Finish Pendrive",
  //   category: "Pendrives",
  //   price: 1399,
  //   image: pendrivesImg,
  //   rating: "4.4",
  //   reviews: 90,
  // },
  // {
  //   id: 18,
  //   name: "Mini Pendrive Pack",
  //   category: "Pendrives",
  //   price: 999,
  //   image: pendrivesImg,
  //   rating: "4.2",
  //   reviews: 55,
  // },
  // {
  //   id: 19,
  //   name: "Ultimate Luxury Hamper",
  //   category: "Hampers",
  //   price: 4999,
  //   image: hampersImg,
  //   rating: "4.9",
  //   reviews: 180,
  // },
  // {
  //   id: 20,
  //   name: "Corporate Gift Hamper",
  //   category: "Hampers",
  //   price: 3999,
  //   image: hampersImg,
  //   rating: "4.8",
  //   reviews: 150,
  // },
];


  const handleAddToCart = (product: Product) => {
    if (totalItems >= 8) {
      toast({
        title: "Maximum limit reached",
        description: "You can only add maximum 8 items to your hamper.",
        variant: "destructive"
      });
      return;
    }

    addToCart(product);
    toast({
      title: "Added to hamper!",
      description: `${product.name} has been added to your custom hamper.`,
    });
  };

  const handleRemoveFromCart = (productId: number) => {
    removeFromCart(productId);
    toast({
      title: "Removed from hamper",
      description: "Item has been removed from your hamper.",
    });
  };

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    if (quantity === 0) {
      handleRemoveFromCart(productId);
      return;
    }
    updateQuantity(productId, quantity);
  };

  const getItemInCart = (productId: number) => {
    return state.items.find(item => item.id === productId);
  };

  const canProceedToCart = totalItems >= 3;

  // Filter products based on category and search
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All Products' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="pt-0">

        {/* Hero Section */}
        <section className="pt-[16vh] pb-12 bg-gradient-to-br from-primary/5 to-accent/10">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-display font-bold text-primary mb-6">
                Our Products
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground font-body leading-relaxed">
                Discover Our Premium Collection of Carefully Curated Gifts
              </p>
            </div>
          </div>
        </section>

        {/* Filters & Search */}
        <section className="py-8 bg-white border-b">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search products..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="text-xs"
                  >
                    {category}
                  </Button>
                ))}
              </div>

              {/* View Toggle */}
              <div className="flex items-center space-x-2">
                <Button
                  variant={viewMode === 'grid' ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-12">
          <div className="container mx-auto px-6">
            {/* Validation Messages */}
            {totalItems > 0 && totalItems < 3 && (
              <Alert className="mb-6">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Please select at least 3 items for your hamper. Currently selected: {totalItems}
                </AlertDescription>
              </Alert>
            )}

            {totalItems >= 8 && (
              <Alert className="mb-6" variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Maximum 8 items allowed in hamper. Remove some items to add more.
                </AlertDescription>
              </Alert>
            )}

            <div className="mb-8 flex justify-between items-center">
              <p className="text-muted-foreground font-body">
                Showing {filteredProducts.length} products
                {selectedCategory !== 'All Products' && ` in ${selectedCategory}`}
              </p>

              {/* Cart Summary */}
              {totalItems > 0 && (
                <Card className="px-4 py-2">
                  <div className="flex items-center space-x-4 text-sm">
                    <span>Items in hamper: {totalItems}</span>
                    <span>Total: ₹{state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)}</span>
                    {canProceedToCart && (
                      <Link to="/packing-selection">
                        <Button size="sm">Proceed to Packing</Button>
                      </Link>
                    )}
                  </div>
                </Card>
              )}
            </div>

            <div className={viewMode === 'grid'
              ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-6"
              : "space-y-4"
            }>
              {filteredProducts.map((product) => (
                <div key={product.id} className={
                  viewMode === 'grid'
                    ? "luxury-card overflow-hidden hover-lift group cursor-pointer"
                    : "luxury-card p-6 flex items-center space-x-6 hover-lift cursor-pointer"
                }>
                  {viewMode === 'grid' ? (
                    <>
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
                        <div className="flex items-center justify-between">
                          <p className="text-lg font-bold text-primary">
                            ₹{product.price.toLocaleString()}
                          </p>
                          {getItemInCart(product.id) ? (
                            <div className="flex items-center space-x-1 opacity-100 transition-opacity">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleUpdateQuantity(product.id, getItemInCart(product.id)!.quantity - 1);
                                }}
                                className="w-5 h-5 rounded bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-semibold w-6 text-center">
                                {getItemInCart(product.id)!.quantity}
                              </span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (totalItems < 8) {
                                    handleUpdateQuantity(product.id, getItemInCart(product.id)!.quantity + 1);
                                  } else {
                                    toast({
                                      title: "Maximum limit reached",
                                      description: "You can only add maximum 8 items to your hamper.",
                                      variant: "destructive"
                                    });
                                  }
                                }}
                                disabled={totalItems >= 8}
                                className="w-5 h-5 rounded bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors disabled:opacity-50"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              className="bg-primary hover:bg-primary/90 text-primary-foreground px-2 py-1 text-xs rounded transition-colors"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAddToCart(product);
                              }}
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
                    </>
                  ) : (
                    <>
                      <div className="w-24 h-24 bg-accent/10 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-display font-semibold text-primary text-lg mb-2">
                          {product.name}
                        </h3>
                        <div className="flex items-center space-x-4">
                          <p className="text-xl font-bold text-primary">
                            ₹{product.price.toLocaleString()}
                          </p>
                          <span className="text-sm text-muted-foreground">
                            ★ {product.rating} ({product.reviews} reviews)
                          </span>
                        </div>
                      </div>
                      {getItemInCart(product.id) ? (
                        <div className="flex items-center space-x-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleUpdateQuantity(product.id, getItemInCart(product.id)!.quantity - 1);
                            }}
                            className="w-6 h-6 rounded bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm font-semibold w-8 text-center">
                            {getItemInCart(product.id)!.quantity}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              if (totalItems < 8) {
                                handleUpdateQuantity(product.id, getItemInCart(product.id)!.quantity + 1);
                              } else {
                                toast({
                                  title: "Maximum limit reached",
                                  description: "You can only add maximum 8 items to your hamper.",
                                  variant: "destructive"
                                });
                              }
                            }}
                            disabled={totalItems >= 8}
                            className="w-6 h-6 rounded bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors disabled:opacity-50"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <Button
                          size="sm"
                          className="text-xs py-1 px-3 h-7"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart(product);
                          }}
                        >
                          <Plus className="w-3 h-3 mr-1" />
                          Add to Hamper
                        </Button>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-xl text-muted-foreground font-body">
                  No products found matching your criteria.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Sticky Cart Summary - Fixed Bottom on Mobile */}
        {totalItems > 0 && (
          <div className="fixed bottom-0 left-0 right-0 bg-background border-t shadow-lg p-4 z-40 md:hidden">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-sm">
                  {totalItems} items • ₹{state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {totalItems < 3 ? `Add ${3 - totalItems} more items` : 'Ready to proceed'}
                </p>
              </div>
              {canProceedToCart ? (
                <Link to="/packing-selection">
                  <Button>Proceed</Button>
                </Link>
              ) : (
                <Button disabled>Need {3 - totalItems} more</Button>
              )}
            </div>
          </div>
        )}

        {/* Bottom Note */}
        <section className="py-12 bg-gradient-to-br from-accent/5 to-primary/5">
          <div className="container mx-auto px-6 text-center">
            <div className="bg-muted/50 rounded-lg p-6 max-w-2xl mx-auto mb-8">
              <h3 className="text-lg font-semibold mb-2">Important Information</h3>
              <p className="text-sm text-muted-foreground">
                • Minimum 3 items required for hamper creation<br />
                • Maximum 8 items allowed per hamper<br />
                • <strong>Minimum order: 5 hampers</strong>
              </p>
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-primary mb-6">
              Explore Our Complete Collection
            </h2>
            <p className="text-muted-foreground font-body mb-8 max-w-2xl mx-auto">
              Can't find what you're looking for? Browse our complete collection of premium gift hampers
              and discover the perfect gift for every occasion.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Products;
