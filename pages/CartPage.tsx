
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Page } from '../types';
import { Icon, IconType } from '../components/Icon';
import { supabase } from '../services/supabase';

// This is a global from the script tag in index.html
declare const Stripe: any;

interface CartPageProps {
  navigate: (page: Page) => void;
}

const CartPage: React.FC<CartPageProps> = ({ navigate }) => {
  const { cart, removeFromCart, updateQuantity, totalPrice, cartCount, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    setCheckoutError(null);

    // Initialize Stripe.js with your publishable key
    const stripe = Stripe('pk_test_51RDXoVR1gnqMgnL9Anwnnm2Sbicmx4kjKpfOnWi0wcQL1nHOcYEdEu1Jtst5laOakc2Tz0V01PGLrHJ9vAqZBqhL00EXFFUZeh');

    try {
      // Use the Supabase client to invoke the edge function
      const { data: session, error: functionError } = await supabase.functions.invoke('create-checkout-session', {
        body: cart,
      });

      if (functionError) {
        throw new Error(functionError.message || 'Could not create checkout session.');
      }

      // Redirect to Stripe Checkout using the session ID from the function
      const { error: stripeError } = await stripe.redirectToCheckout({
        sessionId: session.sessionId,
      });

      if (stripeError) {
        throw stripeError;
      }
    } catch (error: any) {
      console.error('Checkout Error:', error);
      setCheckoutError(error.message);
      setIsCheckingOut(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <h1 className="text-4xl font-bold text-light-text">Your Cart is Empty</h1>
        <p className="mt-4 text-subtle-text">Looks like you haven't added any futuristic furniture yet.</p>
        <button
          onClick={() => navigate('home')}
          className="mt-8 px-8 py-3 bg-neon-cyan text-dark-bg font-bold rounded-lg shadow-neon-glow transition-transform transform hover:scale-105"
        >
          Explore Products
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      <h1 className="text-4xl font-bold mb-8 text-light-text text-center">Your Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map(item => (
            <div key={item.id} className="flex items-center bg-light-bg/50 p-4 rounded-lg border border-neon-blue/20 animate-slide-in-bottom">
              <img src={item.imageUrl} alt={item.name} className="w-24 h-24 object-cover rounded-md" />
              <div className="flex-grow ml-4">
                <h2 className="text-lg font-semibold text-light-text">{item.name}</h2>
                <p className="text-subtle-text">${item.price.toLocaleString()}</p>
              </div>
              <div className="flex items-center space-x-3">
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.id, parseInt(e.target.value, 10))}
                  className="w-16 p-2 bg-dark-bg text-center border border-neon-blue/30 rounded-md focus:ring-1 focus:ring-neon-cyan focus:outline-none"
                />
                <button onClick={() => removeFromCart(item.id)} className="text-subtle-text hover:text-neon-magenta transition-colors">
                  <Icon type={IconType.Trash} />
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="lg:col-span-1">
          <div className="bg-light-bg/50 p-6 rounded-lg border border-neon-blue/20 sticky top-28">
            <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
            <div className="flex justify-between mb-2 text-subtle-text">
              <span>Subtotal ({cartCount} items)</span>
              <span>${totalPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between mb-2 text-subtle-text">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="border-t border-neon-blue/20 my-4"></div>
            <div className="flex justify-between text-xl font-bold text-light-text">
              <span>Total</span>
              <span>${totalPrice.toLocaleString()}</span>
            </div>
            <button
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="w-full mt-6 py-3 bg-neon-magenta text-white font-bold rounded-lg shadow-neon-glow-magenta transition-all transform hover:scale-105 disabled:opacity-75 disabled:cursor-wait"
            >
              {isCheckingOut ? 'Redirecting to payment...' : 'Proceed to Checkout'}
            </button>
            {checkoutError && (
              <p className="text-red-400 text-sm text-center mt-4">{checkoutError}</p>
            )}
            <button 
                onClick={clearCart}
                className="w-full mt-4 py-2 text-subtle-text hover:text-neon-magenta transition-colors text-sm"
            >
                Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;