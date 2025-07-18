"use client";

import React, { FC } from "react";
import { IProduct } from "../../../../helpers/products";
import LabelStock from "../label-stock/label-stock";
import { useRouter } from "next/navigation";
import { routes } from "@/routes";
import AddCartButton from "./add-cart-button";

const ProductCard: FC<Partial<IProduct>> = (product) => {
 const {
  description,
  id,
  name,
  price,
  image,
  stock,
  } = product
  const router = useRouter();
  const handleClick = () => {
    router.push(`${routes.product_detail}/${id}/${name}`);
  };

  const placeholderImage = "/images/placeholder.png"; // Ruta de la imagen de marcador de posición
  return (
    <div
      className="w-full max-w-sm bg-white border border-primary-200 rounded-lg shadow-sm dark:bg-primary-800 dark:border-primary-700 overflow-hidden flex flex-col"
      onClick={handleClick}
    >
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
          <h5 className="text-xl font-semibold tracking-tight text-primary-900 dark:text-white mt-2">
            {name || "Product Name"}
          </h5>
        </a>
        <p className="mt-2 text-primary-700 dark:text-primary-400 text-sm flex-grow">
          {description || "Product Description"}
        </p>

        <div className="mt-2">
          <span className="text-1xl font-bold text-secondary-100 dark:text-white"></span>
          <LabelStock stock={stock || 0} />
        </div>

        <div className="flex items-center justify-between mt-4">
          <span className="text-1xl font-bold text-primary-700 dark:text-white">
            ${price ? price.toFixed(2) : "0.00"}
          </span>
          <AddCartButton product={product}/>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
