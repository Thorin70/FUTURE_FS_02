
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Page } from '../types';
import { Icon, IconType } from './Icon';

interface HeaderProps {
  navigate: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ navigate }) => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-dark-bg/80 backdrop-blur-lg border-b border-neon-blue/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div 
            className="text-2xl font-bold tracking-widest cursor-pointer text-neon-pink hover:text-white transition-colors duration-300 neon-logo"
            onClick={() => navigate('home')}
            style={{
              textShadow: '0 0 0 #ff00cc',
              color: '#ff00cc'
            }}
          >
            SHOPIT
          </div>
          <nav className="flex items-center space-x-6">
            <button
              onClick={() => navigate('cart')}
              className="relative text-subtle-text hover:text-neon-cyan transition-colors duration-300"
              aria-label="Open cart"
            >
              <Icon type={IconType.Cart} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-neon-magenta text-xs font-bold text-white shadow-md shadow-neon-magenta/50">
                  {cartCount}
                </span>
              )}
            </button>
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-subtle-text hidden sm:block">Welcome, {user.email.split('@')[0]}</span>
                <button
                  onClick={logout}
                  className="px-4 py-2 text-sm border border-neon-magenta rounded-md text-neon-magenta hover:bg-neon-magenta hover:text-white transition-all duration-300 hover:shadow-neon-glow-magenta"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigate('auth')}
                className="flex items-center space-x-2 px-4 py-2 text-sm border border-neon-cyan rounded-md text-neon-cyan hover:bg-neon-cyan hover:text-white transition-all duration-300 hover:shadow-neon-glow"
              >
                <Icon type={IconType.User} />
                <span>Login / Sign Up</span>
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
