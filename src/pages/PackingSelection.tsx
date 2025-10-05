import React, { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, ArrowLeft, ShoppingCart, Plus, Minus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

interface PackingDesign {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
}

const PackingSelection = () => {
  const { state, setPackingDesign, setHamperQuantity, clearCart } = useCart();
  const [selectedPacking, setSelectedPacking] = useState<PackingDesign | null>(null);
  const [step, setStep] = useState<'packing' | 'quantity' | 'confirmation'>('packing');
  const navigate = useNavigate();
  const { toast } = useToast();

  const packingDesigns: PackingDesign[] = [
    {
      id: 'elegant-box',
      name: 'Elegant Gift Box',
      price: 150,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop',
      description: 'Premium wooden box with velvet interior and gold accents'
    },
    {
      id: 'luxury-basket',
      name: 'Luxury Wicker Basket',
      price: 200,
      image: 'https://images.unsplash.com/photo-1606212587351-9c03d0b87ec0?w=400&h=300&fit=crop',
      description: 'Handwoven wicker basket with satin ribbon and custom card'
    },
    {
      id: 'premium-pouch',
      name: 'Premium Silk Pouch',
      price: 100,
      image: 'https://images.unsplash.com/photo-1607734834519-d8576ae60ea4?w=400&h=300&fit=crop',
      description: 'Luxurious silk pouch with drawstring and embossed logo'
    },
    {
      id: 'royal-chest',
      name: 'Royal Treasure Chest',
      price: 300,
      image: 'https://images.unsplash.com/photo-1594736797933-d0dc9da82d78?w=400&h=300&fit=crop',
      description: 'Ornate chest with brass hinges and personalized engraving'
    }
  ];

  const handlePackingSelect = (packing: PackingDesign) => {
    setSelectedPacking(packing);
    setPackingDesign(packing);
    setStep('quantity');
  };

  const handleQuantityConfirm = () => {
    setStep('confirmation');
  };

  const sendToWhatsApp = () => {
    const orderDetails = {
      products: state.items.map(item => `${item.name} (Qty: ${item.quantity})`).join(', '),
      packingDesign: selectedPacking?.name || '',
      hamperQuantity: state.hamperQuantity,
      totalPrice: getTotalPrice()
    };

    const message = `New Order Details:
    
Products: ${orderDetails.products}
Packing Design: ${orderDetails.packingDesign}
Number of Hampers: ${orderDetails.hamperQuantity}
Total Price: ₹${orderDetails.totalPrice}

Please contact me for delivery details.`;

    const whatsappNumber = '+919131871919';
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace('+', '')}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  const handleFinalizeOrder = () => {
    toast({
      title: "Order Sent!",
      description: "Your order details have been sent via WhatsApp. You will be contacted shortly for delivery details.",
    });

    sendToWhatsApp();
    clearCart();
    navigate('/');
  };

  const getTotalPrice = () => {
    const itemsTotal = state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const packingPrice = selectedPacking?.price || 0;
    return (itemsTotal + packingPrice) * state.hamperQuantity;
  };

  const updateQuantity = (increment: boolean) => {
    const newQuantity = increment ? state.hamperQuantity + 1 : state.hamperQuantity - 1;
    if (newQuantity >= 1) {
      setHamperQuantity(newQuantity);
    }
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-3xl font-display font-bold mb-4">No Items in Cart</h1>
          <p className="text-muted-foreground mb-8">Please add items to your cart before selecting packing.</p>
          <Link to="/products">
            <Button>Browse Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      
      <main className="container mx-auto px-6 py-8 mt-24">
        {/* Back Button */}
        <div className="mb-8">
          <Link to="/products" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft size={20} className="mr-2" />
            Back to Products
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {step === 'packing' && (
              <>
                <div>
                  <h1 className="text-3xl font-display font-bold mb-2">Select Packing Design</h1>
                  <p className="text-muted-foreground">Choose the perfect presentation for your gift hamper</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {packingDesigns.map((packing) => (
                    <Card
                      key={packing.id}
                      className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                        selectedPacking?.id === packing.id ? 'ring-2 ring-primary' : ''
                      }`}
                      onClick={() => handlePackingSelect(packing)}
                    >
                      <div className="relative">
                        <img
                          src={packing.image}
                          alt={packing.name}
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                        {selectedPacking?.id === packing.id && (
                          <div className="absolute top-3 right-3 bg-primary text-primary-foreground rounded-full p-2">
                            <Check size={16} />
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-lg">{packing.name}</h3>
                          <Badge variant="secondary">₹{packing.price}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{packing.description}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </>
            )}

            {step === 'quantity' && (
              <>
                <div>
                  <h1 className="text-3xl font-display font-bold mb-2">Select Number of Hampers</h1>
                  <p className="text-muted-foreground">Choose how many hampers you want to order</p>
                </div>

                <Card className="p-8 text-center">
                  <div className="space-y-6">
                    <div className="flex items-center justify-center space-x-4">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateQuantity(false)}
                        disabled={state.hamperQuantity <= 1}
                      >
                        <Minus size={16} />
                      </Button>
                      
                      <div className="text-4xl font-bold bg-primary/10 px-8 py-4 rounded-lg min-w-[120px]">
                        {state.hamperQuantity}
                      </div>
                      
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateQuantity(true)}
                      >
                        <Plus size={16} />
                      </Button>
                    </div>
                    
                    <p className="text-muted-foreground">Hampers</p>
                    
                    <div className="flex space-x-4 justify-center">
                      <Button variant="outline" onClick={() => setStep('packing')}>
                        Back to Packing
                      </Button>
                      <Button onClick={handleQuantityConfirm}>
                        Confirm Quantity
                      </Button>
                    </div>
                  </div>
                </Card>
              </>
            )}

            {step === 'confirmation' && (
              <>
                <div>
                  <h1 className="text-3xl font-display font-bold mb-2">Order Confirmation</h1>
                  <p className="text-muted-foreground">Please review your order details before finalizing</p>
                </div>

                <Card className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Selected Products:</h3>
                      <div className="space-y-2">
                        {state.items.map((item) => (
                          <div key={item.id} className="flex justify-between items-center bg-muted p-3 rounded-lg">
                            <span>{item.name} × {item.quantity}</span>
                            <span className="font-medium">₹{item.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold text-lg mb-2">Packing Design:</h3>
                      <div className="flex justify-between items-center bg-muted p-3 rounded-lg">
                        <span>{selectedPacking?.name}</span>
                        <span className="font-medium">₹{selectedPacking?.price}</span>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold text-lg mb-2">Number of Hampers:</h3>
                      <div className="bg-muted p-3 rounded-lg">
                        <span className="text-2xl font-bold">{state.hamperQuantity}</span>
                        <span className="ml-2">Hampers</span>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex justify-between items-center text-xl font-bold">
                        <span>Total Amount:</span>
                        <span>₹{getTotalPrice()}</span>
                      </div>
                    </div>

                    <div className="flex space-x-4 pt-4">
                      <Button variant="outline" onClick={() => setStep('quantity')}>
                        Back to Quantity
                      </Button>
                      <Button onClick={handleFinalizeOrder} className="flex-1">
                        Send Order via WhatsApp
                      </Button>
                    </div>
                  </div>
                </Card>
              </>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  <ShoppingCart size={20} className="mr-2" />
                  Order Summary
                </h3>
                
                <div className="space-y-3 mb-4">
                  {state.items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-sm">
                      <span>{item.name} x{item.quantity}</span>
                      <span>₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                {step === 'packing' && (
                  <div className="bg-muted p-3 rounded-lg text-sm text-center">
                    Select a packing design to continue
                  </div>
                )}

                {step === 'quantity' && (
                  <>
                    <div className="border-t pt-3 mb-4">
                      <div className="flex justify-between items-center text-sm">
                        <span>Per Hamper Total</span>
                        <span>₹{state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0) + (selectedPacking?.price || 0)}</span>
                      </div>
                    </div>
                    
                    <div className="border-t pt-3 mb-4">
                      <div className="flex justify-between items-center text-sm">
                        <span>Number of Hampers</span>
                        <span>{state.hamperQuantity}</span>
                      </div>
                    </div>

                    <div className="border-t pt-3 mb-4">
                      <div className="flex justify-between items-center font-semibold">
                        <span>Total Amount</span>
                        <span>₹{getTotalPrice()}</span>
                      </div>
                    </div>

                  </>
                )}

                {step === 'confirmation' && (
                  <>
                    <div className="border-t pt-3 mb-4">
                      <div className="flex justify-between items-center font-semibold">
                        <span>Final Total</span>
                        <span>₹{getTotalPrice()}</span>
                      </div>
                    </div>

                    <div className="bg-primary/10 p-3 rounded-lg mb-4 text-sm text-center">
                      <strong>Ready to send:</strong> Order details will be sent via WhatsApp
                    </div>
                  </>
                )}
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PackingSelection;