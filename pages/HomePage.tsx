
import React, { useState, useEffect, useCallback } from 'react';
import { Product } from '../types';
import { api } from '../services/api';
import ProductCard from '../components/ProductCard';
import Spinner from '../components/Spinner';
import { Icon, IconType } from '../components/Icon';

const HomePage: React.FC = () => {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [inputSearchTerm, setInputSearchTerm] = useState<string>('');
  const [activeSearchTerm, setActiveSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Living Room', 'Office', 'Bedroom', 'Dining', 'Storage', 'Lighting'];

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const fetchedProducts = await api.getProducts();
      setAllProducts(fetchedProducts);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    let products = [...allProducts];

    if (selectedCategory !== 'All') {
      products = products.filter(p => p.category === selectedCategory);
    }

    if (activeSearchTerm) {
      const lowercasedTerm = activeSearchTerm.toLowerCase();
      products = products.filter(product =>
        product.name.toLowerCase().includes(lowercasedTerm) ||
        product.description.toLowerCase().includes(lowercasedTerm)
      );
    }
    
    setFilteredProducts(products);
  }, [activeSearchTerm, selectedCategory, allProducts]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveSearchTerm(inputSearchTerm);
  };

  return (
    <div className="animate-fade-in">
      <div className="text-center py-12">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-neon-cyan to-neon-magenta animate-pulse-glow">
          Future of Comfort
        </h1>
        <p className="mt-4 text-lg text-subtle-text max-w-2xl mx-auto">
          Discover furniture designed for the next generation. Sleek, intelligent, and built to inspire.
        </p>
      </div>

      <form onSubmit={handleSearchSubmit} className="mb-12 max-w-2xl mx-auto">
        <div className="relative">
          <input
            type="text"
            value={inputSearchTerm}
            onChange={(e) => setInputSearchTerm(e.target.value)}
            placeholder="Search for a Quantum Sofa..."
            className="w-full pl-12 pr-4 py-3 bg-light-bg/70 border border-neon-blue/30 rounded-full focus:ring-2 focus:ring-neon-cyan focus:outline-none transition-all duration-300"
          />
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-neon-blue">
            <Icon type={IconType.Search} />
          </div>
        </div>
      </form>

      <div className="flex justify-center items-center flex-wrap gap-3 md:gap-4 mb-12 animate-fade-in">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-300 ${
              selectedCategory === category
                ? 'bg-neon-cyan text-dark-bg shadow-neon-glow border-neon-cyan'
                : 'border-neon-blue/30 text-subtle-text hover:border-neon-cyan hover:text-neon-cyan'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {loading ? (
        <Spinner />
      ) : (
        <>
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <h2 className="text-2xl font-bold text-light-text">No Products Found</h2>
              <p className="mt-2 text-subtle-text">Try adjusting your search or category filters.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default HomePage;
