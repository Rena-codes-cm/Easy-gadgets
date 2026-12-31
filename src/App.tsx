import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import { CartProvider, useCart } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import QuickViewModal from './components/QuickViewModal';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import About from './pages/About';
import Contact from './pages/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

function ToastBanner() {
  const { toastMessage, dismissToast, openDrawer } = useCart();

  if (!toastMessage) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-xl border border-[#E8E8E5] bg-[#191919] px-4 py-3 text-sm text-[#FAFAF8] shadow-lg animate-scale-in"
      role="status"
      aria-live="polite"
    >
      <Check className="h-4 w-4 shrink-0 text-[#86A4FA]" aria-hidden="true" />
      <span className="min-w-0 flex-1 truncate">{toastMessage}</span>
      <button
        type="button"
        onClick={() => {
          dismissToast();
          openDrawer();
        }}
        className="shrink-0 whitespace-nowrap text-xs font-semibold text-[#86A4FA] hover:underline"
      >
        View Cart
      </button>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="shrink-0 text-[#FAFAF8]/60 hover:text-white"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

function AppShell() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF8] text-[#191919]">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:slug" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <QuickViewModal />
      <ToastBanner />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <HashRouter>
        <AppShell />
      </HashRouter>
    </CartProvider>
  );
}
