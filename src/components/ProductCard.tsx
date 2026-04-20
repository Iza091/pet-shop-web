import React from 'react';
import type { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
  onPress?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onPress }) => {
  return (
    <div 
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
      onClick={() => onPress?.(product)}
    >
      <div className="h-40 bg-gray-200 flex items-center justify-center">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <span className="text-gray-400">🐾</span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg">{product.name}</h3>
        <p className="text-gray-600 text-sm">{product.brand}</p>
        <p className="text-green-500 font-bold mt-2">${product.price}</p>
      </div>
    </div>
  );
};