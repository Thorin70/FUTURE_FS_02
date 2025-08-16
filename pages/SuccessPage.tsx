
import React, { useEffect } from 'react';
import { Page } from '../types';
import { Icon, IconType } from '../components/Icon';

interface SuccessPageProps {
  navigate: (page: Page) => void;
}

const SuccessPage: React.FC<SuccessPageProps> = ({ navigate }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('home');
    }, 5000); // Redirect after 5 seconds

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in">
      <div className="w-full max-w-md p-8 bg-light-bg/50 border border-neon-cyan/50 rounded-xl shadow-2xl shadow-neon-glow backdrop-blur-md">
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-500/20 border-2 border-green-400">
            <Icon type={IconType.Check} className="w-10 h-10 text-green-400" />
        </div>
        <h1 className="text-3xl font-bold text-light-text mt-6">Payment Successful!</h1>
        <p className="mt-4 text-subtle-text">
          Thank you for your purchase. Your order is being processed and you will receive a confirmation email shortly.
        </p>
        <p className="mt-2 text-sm text-subtle-text">
          You will be redirected to the homepage in 5 seconds.
        </p>
        <button
          onClick={() => navigate('home')}
          className="mt-8 w-full px-8 py-3 bg-neon-cyan text-dark-bg font-bold rounded-lg shadow-neon-glow transition-transform transform hover:scale-105"
        >
          Return to Homepage
        </button>
      </div>
    </div>
  );
};

export default SuccessPage;
