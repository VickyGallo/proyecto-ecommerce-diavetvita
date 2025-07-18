'use client'

import Button from '@/components/ui/button';
import { useCartContext } from '@/context/cartContext';
import Link from 'next/link';
import React from 'react'

const ProductCartCard = (product:Partial<IProduct> | null ) => {
    const {removeFromCart} = useCartContext();
    if (!product) return
    
     return (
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
                <div className="flex-1">
                  <h2 className="text-lg font-semibold">{product.name}</h2>
                  <span className="text-gray-700 font-medium">${product.price}</span>
                  <div className="mt-2 text-sm text-gray-500">
                    <span>ID: {product.id}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end space-y-2">
                <Link href={`/product-detail/${product.id}`} passHref> </Link>
                <Button
                  label="Eliminar"
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition duration-200"
                  onClick={() => removeFromCart(product.id || 0)}
                />
              </div>
            </li>
    )
};

export default ProductCartCard;