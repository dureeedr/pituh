import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { ShoppingCart } from "./components";
import AgeVerificationModal from "./components/AgeVerificationModal";
import Index from "./pages/Index";
import WineCategory from "./pages/WineCategory";
import ProductDetailSimple from "./pages/ProductDetailSimple";
import AboutUs from "./pages/AboutUs";
import News from "./pages/News";
import Checkout from "./pages/Checkout";
import NotFound from "./pages/NotFound";
import { useState, useEffect } from "react";

const queryClient = new QueryClient();

const App = () => {
  const [showAgeModal, setShowAgeModal] = useState(false);

  useEffect(() => {
    // Check if user has already verified their age
    const ageVerified = localStorage.getItem('age-verified');
    if (!ageVerified) {
      setShowAgeModal(true);
    }
  }, []);

  const handleAgeVerification = (isOfAge: boolean) => {
    if (isOfAge) {
      // User confirmed they are 18+, store in localStorage and close modal
      localStorage.setItem('age-verified', 'true');
      setShowAgeModal(false);
    } else {
      // User is under 18, we keep the modal open to show the underage message
      // The modal will handle closing itself after showing the message
      setShowAgeModal(false);
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CartProvider>
          <Toaster />
          <Sonner />
          <AgeVerificationModal
            isOpen={showAgeModal}
            onVerify={handleAgeVerification}
          />
          <BrowserRouter>
            <ShoppingCart />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/wine" element={<WineCategory />} />
              <Route path="/product/:productName" element={<ProductDetailSimple />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/news" element={<News />} />
              <Route path="/checkout" element={<Checkout />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

createRoot(document.getElementById("root")!).render(<App />);
