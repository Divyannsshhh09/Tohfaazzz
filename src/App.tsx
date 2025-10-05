import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { CartProvider, useCart } from '@/contexts/CartContext';
import { useEffect } from "react";
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingMiniCart from '@/components/FloatingMiniCart';
import Index from "./pages/Index";
import AboutUs from "./pages/AboutUs";
import Products from "./pages/Products";
import ContactUs from "./pages/ContactUs";
import CorporateGifts from "./pages/CorporateGifts";
import WeddingGifts from "./pages/WeddingGifts";
import PartyGifts from "./pages/PartyGifts";
import BusinessGifts from "./pages/BusinessGifts";
import PackingSelection from "./pages/PackingSelection";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Component to handle scroll to top on route change
const ScrollToTop = () => {
  const location = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  
  return null;
};

const AppContent = () => {
  const { state, setDrawerOpen } = useCart();
  
  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 slide-down">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/products" element={<Products />} />
            <Route path="/customize" element={<Products />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/corporate-gifts" element={<CorporateGifts />} />
            <Route path="/wedding-gifts" element={<WeddingGifts />} />
            <Route path="/party-gifts" element={<PartyGifts />} />
            <Route path="/business-gifts" element={<BusinessGifts />} />
            <Route path="/packing-selection" element={<PackingSelection />} />
             <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <FloatingMiniCart />
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CartProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <AppContent />
        </BrowserRouter>
      </TooltipProvider>
    </CartProvider>
  </QueryClientProvider>
);

export default App;
