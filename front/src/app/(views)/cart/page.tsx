import React from 'react';
import { products } from '../../../../helpers/products';
import Link from 'next/link';
import { ConfirmOrder } from './component/confirm_order';
import ProductCardCart from '@/components/cards/product-card-cart';

const PageCart = () => {
  // Simulando un carrito con los primeros 3 productos
  const cart = products.slice(0, 3);

  // Calcula el total del carrito
  const total = cart.reduce((acc, product) => acc + product.price, 0);
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Mi carrito</h1>
      {cart.length > 0 && (
       <ConfirmOrder/>
      )}
      {cart.length === 0 ? (
        <p className="text-gray-500">Tu carrito está vacío.</p>
      ) : (
        <ul className="space-y-4">
          <ProductCardCart {...cart[0]}/>
          {cart.map((product) => (
            <li
              key={product.id}
              className="flex items-center justify-between p-4 border rounded-lg bg-white shadow-sm"
            >
              <div className="flex items-center space-x-4 flex-1">
          <img
            src={product.image}
            alt={product.name}
            className="w-20 h-20 object-cover rounded-lg border"
          />
          <div>
            <h2 className="text-lg font-semibold">{product.name}</h2>
            <p className="text-gray-700 font-medium">${product.price}</p>
            <div className="mt-2 text-sm text-gray-500">
              <span>ID: {product.id}</span>
            </div>
          </div>
              </div>
              <div className="flex flex-col items-end space-y-2">
          <Link href={`/product-detail/${product.id}`} passHref>
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-200">
              Ver Detalles
            </button>
          </Link>
          <button
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition duration-200"
            // Aquí deberías agregar la lógica para eliminar el producto del carrito
            // onClick={() => alert('Eliminar producto (lógica no implementada)')}
          >
            Eliminar
          </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

  export default PageCart;