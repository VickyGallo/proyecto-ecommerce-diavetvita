"use client";

import React from 'react';
import ProductCard from '../../components/cards/product-card';
import { products, IProduct } from '../../../helpers/products';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-primary-100 py-8">
      <h1 className="text-4xl font-bold text-center text-primary-900 mb-8">Nuestros Productos</h1>
      <div className="flex flex-wrap justify-center">
        {/* Mapea sobre los productos importados */}
        {products.map((product: IProduct, index: number) => ( // Usamos 'index' como key ya que no hay una propiedad 'id' única en los datos del producto
          // Nota importante: Usar el índice como 'key' es una solución alternativa cuando los datos no tienen un ID único.
          // Si la lista de productos puede cambiar de orden, o si se añaden/eliminan elementos en el medio,
          // esto podría causar problemas de rendimiento o de renderizado en React.
          // La mejor práctica es que cada elemento de una lista tenga un 'id' único y estable.
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
