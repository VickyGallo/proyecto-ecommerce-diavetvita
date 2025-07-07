import React from 'react';
import { IProduct } from '../../../helpers/products';


interface ProductCardProps {
  product: IProduct; 
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-xl p-6 m-4 w-72 flex flex-col items-center text-center transform transition duration-300 hover:scale-105 hover:shadow-2xl">
      <img
        src={product.image} 
        alt={product.name}
        className="w-48 h-48 object-cover rounded-md mb-4"
        onError={(e) => {
          e.currentTarget.src = "https://placehold.co/192x192/E2E8F0/1A202C?text=No+Image";
        }}
      />
      {/* Nombre del producto */}
      <h3 className="text-xl font-semibold text-primary-800 mb-2">{product.name}</h3>
      {/* Descripción del producto */}
      <p className="text-primary-600 text-sm mb-4 flex-grow">{product.description}</p>
      {/* Precio del producto */}
      <div className="text-2xl font-bold text-secondary-600 mb-4">${product.price.toFixed(2)}</div>
      {/* Botón para añadir al carrito */}
      <button className="bg-secondary-500 hover:bg-secondary-600 text-white font-bold py-2 px-4 rounded-full transition duration-300 ease-in-out transform hover:-translate-y-1">
        Añadir al carrito
      </button>
    </div>
  );
};

export default ProductCard;
