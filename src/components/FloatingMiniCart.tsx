import React, { useState, useEffect } from 'react';
import { ShoppingBag, X, Plus, Minus } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const FloatingMiniCart: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { state, updateQuantity, removeFromCart, getTotalPrice, getItemCount } = useCart();
  const navigate = useNavigate();

  // Optional: persist cart in localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.items));
  }, [state.items]);

  const handleProceedToPacking = () => {
    setIsExpanded(false);      // close mini cart
    navigate('/packing-selection'); // React Router navigation (no page reload)
  };

  if (getItemCount() === 0) return null;

  return (
    <>
      {/* Backdrop for expanded state */}
      {isExpanded && (
        <div
          className="fixed inset-0 bg-black/20 z-40 transition-opacity duration-300"
          onClick={() => setIsExpanded(false)}
        />
      )}

      {/* Mini Cart Widget */}
      <div
        className={`fixed top-24 right-2 z-50 transform transition-all duration-300 ${
          isExpanded ? 'scale-100' : 'scale-95 opacity-100'
        }`}
      >
        {!isExpanded ? (
          // Collapsed State - Floating Button
          <button
            onClick={() => setIsExpanded(true)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full p-4 shadow-royal hover-lift transition-all duration-300 flex items-center space-x-2"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="bg-primary-light text-primary rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold">
              {getItemCount()}
            </span>
          </button>
        ) : (
          // Expanded State - Popup
          <div className="bg-background border border-border rounded-2xl shadow-2xl w-80 max-h-96 overflow-hidden animate-scale-in">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-4 h-4 text-primary" />
                <h3 className="font-display font-semibold text-foreground">Your Hamper</h3>
              </div>
              <button
                onClick={() => setIsExpanded(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Items */}
            <div className="max-h-48 overflow-y-auto p-3 space-y-3 scrollbar-thin scrollbar-thumb-primary/50 scrollbar-track-muted/20">
              {state.items.map((item) => (
                <div key={item.id} className="flex items-center space-x-3 p-2 bg-muted/20 rounded-lg">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-10 h-10 rounded object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-xs text-foreground truncate">{item.name}</h4>
                    <p className="text-xs text-primary font-semibold">₹{item.price}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    {/* 🔥 Fixed Minus Button */}
                    <button
                      onClick={() => {
                        if (item.quantity > 1) {
                          updateQuantity(item.id, item.quantity - 1);
                        } else {
                          removeFromCart(item.id); // remove if quantity = 1
                        }
                      }}
                      className="w-5 h-5 rounded bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>

                    <span className="w-6 text-center text-xs font-medium">{item.quantity}</span>

                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-5 h-5 rounded bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-border p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-display font-semibold text-sm">Total:</span>
                <span className="font-display font-bold text-primary">₹{getTotalPrice()}</span>
              </div>
              <Button
                onClick={handleProceedToPacking}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-sm py-2"
              >
                Proceed to Packing
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default FloatingMiniCart;
