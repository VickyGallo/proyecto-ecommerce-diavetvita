import React, { FC } from 'react';
import Image from 'next/image';
import { IProduct } from '../../../helpers/products';
import LabelStock from '../ui/label-stock/label-stock';
import { useRouter } from 'next/navigation';
import { routes } from '@/routes';

const ProductCard: FC<Partial<IProduct>> = ({ 
  id, 
  name, 
  description, 
  price, 
  image, 
  stock
 }) => { 

  const router = useRouter();

  const handleClick = () => {
    router.push(`${routes.product_detail}/${id}/${name}`);
  }

  const placeholderImage = '/images/placeholder.png'; // Ruta de la imagen de marcador de posición
  return (
    <div className="w-full max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 overflow-hidden flex flex-col"
      onClick={handleClick}>
      <a href={`/products/${id}`} className="block flex-shrink-0">
        <img
          src={image || placeholderImage}
          alt={name || "Product Image"}
          width={400}
          height={400}
          className="p-8 rounded-t-lg object-cover w-full h-full"
        />
      </a>

      <div className="px-5 pb-5 flex flex-col flex-grow">
        <a href={`/products/${id}`}>
          <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white mt-2">
            {name || "Product Name"}
          </h5>
        </a>
        <p className="mt-2 text-gray-700 dark:text-gray-400 text-sm flex-grow">
          {description || "Product Description"}
        </p>
        
        <div className="mt-2">
          <LabelStock stock={stock || 0} />
        </div>

        <div className="flex items-center justify-between mt-4">
          <span className="text-3xl font-bold text-gray-900 dark:text-white">
            ${price ? price.toFixed(2) : "0.00"}
          </span>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full transition duration-300 ease-in-out transform hover:scale-105">
            Ver Detalles
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
