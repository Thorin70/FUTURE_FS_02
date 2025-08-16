
import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AuthPage from './pages/AuthPage';
import CartPage from './pages/CartPage';
import SuccessPage from './pages/SuccessPage';
import { AuthProvider } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';
import { Page } from './types';
import { Icon, IconType } from './components/Icon';

const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  useEffect(() => {
    const handler = (e: CustomEvent) => {
      setCurrentPage(e.detail);
      window.scrollTo(0, 0);
    };
    window.addEventListener('navigate', handler as EventListener);
    return () => window.removeEventListener('navigate', handler as EventListener);
  }, []);
  const { clearCart } = useCart();

  const navigate = useCallback((page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('checkout') === 'success') {
      clearCart();
      navigate('success');
      // Clean up URL to prevent issues on refresh
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [navigate, clearCart]);


  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'auth':
        return <AuthPage navigate={navigate} />;
      case 'cart':
        return <CartPage navigate={navigate} />;
      case 'success':
        return <SuccessPage navigate={navigate} />;
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen font-sans bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]">
      <Header navigate={navigate} />
      <main className="container mx-auto px-4 py-8">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}


const App: React.FC = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
};

const Footer: React.FC = () => (
  <footer className="bg-light-bg/30 border-t border-neon-blue/20 text-subtle-text mt-12 backdrop-blur-sm">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <h2 className="text-2xl font-bold tracking-widest text-neon-pink neon-logo" style={{ textShadow: '0 0 0 #ff00cc', color: '#ff00cc' }}>SHOPIT</h2>
          <p className="text-xs mt-2">Experience the future of living, today.</p>
        </div>
        <div>
          <h3 className="font-bold text-light-text mb-4">Categories</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-neon-cyan transition-colors">Living Room</a></li>
            <li><a href="#" className="hover:text-neon-cyan transition-colors">Office</a></li>
            <li><a href="#" className="hover:text-neon-cyan transition-colors">Bedroom</a></li>
            <li><a href="#" className="hover:text-neon-cyan transition-colors">Dining</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-light-text mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <button
                className="hover:text-neon-cyan transition-colors bg-transparent border-none p-0 m-0 text-inherit cursor-pointer"
                onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'about' }))}
              >
                About Us
              </button>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-light-text mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="https://github.com/Thorin70" aria-label="Github" className="hover:text-neon-cyan transition-colors"><Icon type={IconType.Github} /></a>
            <a href="https://www.linkedin.com/in/yasar-beg-5946ab367/" aria-label="LinkedIn" className="hover:text-neon-cyan transition-colors"><Icon type={IconType.LinkedIn} /></a>
            
          </div>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-neon-blue/10 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} shopit Furniture. All rights reserved.</p>
      </div>
    </div>
  </footer>
);


export default App;