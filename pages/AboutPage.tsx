import React from 'react';

const AboutPage: React.FC = () => (
  <div className="min-h-screen bg-dark-bg text-light-text py-16 px-4 flex flex-col items-center justify-center">
    <h1 className="text-4xl font-bold text-neon-pink mb-6 tracking-widest neon-logo" style={{ color: '#ff00cc' }}>About Us</h1>
    <p className="max-w-2xl text-lg text-center mb-8">
      Welcome to <span className="font-bold text-neon-pink">shopit Furniture</span>!<br />
      We blend futuristic design with everyday comfort, offering furniture that transforms your living space into an experience. Our mission is to deliver innovative, sustainable, and stylish solutions for modern homes and offices.
    </p>
    <div className="flex space-x-6 mt-8">
      <a href="https://github.com/Thorin70" aria-label="Github" className="hover:text-neon-pink transition-colors text-3xl"><i className="fab fa-github"></i></a>
      <a href="https://www.linkedin.com/in/yasar-beg-5946ab367/" aria-label="LinkedIn" className="hover:text-neon-pink transition-colors text-3xl"><i className="fab fa-linkedin"></i></a>
    </div>
    <p className="mt-12 text-sm text-subtle-text">&copy; {new Date().getFullYear()} shopit Furniture. All rights reserved.</p>
  </div>
);

export default AboutPage;
