
import React from 'react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { Icon, IconType } from './Icon';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group relative bg-light-bg/50 rounded-lg overflow-hidden border border-neon-blue/20 backdrop-blur-sm transition-all duration-300 hover:border-neon-cyan hover:shadow-neon-glow animate-slide-in-bottom">
      <div className="overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-5">
        <h3 className="text-xl font-semibold text-light-text truncate">{product.name}</h3>
        <p className="text-subtle-text mt-2 text-sm h-10 overflow-hidden">{product.description}</p>
        <div className="flex justify-between items-center mt-4">
          <p className="text-2xl font-bold text-neon-cyan">${product.price.toLocaleString()}</p>
          <button
            onClick={() => addToCart(product)}
            className="flex items-center justify-center w-12 h-12 bg-neon-blue/20 text-neon-cyan rounded-full border border-neon-blue/50 transition-all duration-300 group-hover:bg-neon-cyan group-hover:text-dark-bg group-hover:scale-110 group-hover:shadow-neon-glow"
            aria-label={`Add ${product.name} to cart`}
          >
            <Icon type={IconType.Plus} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
