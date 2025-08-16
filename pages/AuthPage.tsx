
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Page } from '../types';

interface AuthPageProps {
  navigate: (page: Page) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ navigate }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!isLogin && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    
    // Mock authentication
    console.log(`${isLogin ? 'Logging in' : 'Signing up'} with`, { email });
    login(email);
    navigate('home');
  };

  return (
    <div className="flex items-center justify-center min-h-[60vh] animate-fade-in">
      <div className="w-full max-w-md p-8 space-y-8 bg-light-bg/50 border border-neon-blue/20 rounded-xl shadow-2xl shadow-neon-blue/10 backdrop-blur-md">
        <div>
          <h2 className="text-3xl font-bold text-center text-light-text">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="mt-2 text-center text-sm text-subtle-text">
            Or{' '}
            <button onClick={() => setIsLogin(!isLogin)} className="font-medium text-neon-cyan hover:text-neon-magenta transition-colors">
              {isLogin ? 'start your journey' : 'log in to your account'}
            </button>
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-neon-blue/30 bg-dark-bg placeholder-subtle-text text-light-text rounded-t-md focus:outline-none focus:ring-neon-cyan focus:border-neon-cyan focus:z-10 sm:text-sm transition-colors"
                placeholder="Email address"
              />
            </div>
            <div>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`appearance-none rounded-none relative block w-full px-3 py-3 border border-neon-blue/30 bg-dark-bg placeholder-subtle-text text-light-text ${isLogin ? 'rounded-b-md' : ''} focus:outline-none focus:ring-neon-cyan focus:border-neon-cyan focus:z-10 sm:text-sm transition-colors`}
                placeholder="Password"
              />
            </div>
            {!isLogin && (
              <div>
                <input
                  id="confirm-password"
                  name="confirm-password"
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="appearance-none rounded-none relative block w-full px-3 py-3 border border-neon-blue/30 bg-dark-bg placeholder-subtle-text text-light-text rounded-b-md focus:outline-none focus:ring-neon-cyan focus:border-neon-cyan focus:z-10 sm:text-sm transition-colors"
                  placeholder="Confirm Password"
                />
              </div>
            )}
          </div>
          
          {error && <p className="text-sm text-red-400 text-center">{error}</p>}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-neon-blue hover:bg-neon-cyan/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-bg focus:ring-neon-cyan transition-all duration-300 shadow-lg shadow-neon-blue/30 hover:shadow-neon-glow"
            >
              {isLogin ? 'Sign In' : 'Sign Up'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthPage;
