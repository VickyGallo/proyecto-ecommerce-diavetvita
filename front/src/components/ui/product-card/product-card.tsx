"use client";

import React, { FC } from "react";
import { IProduct } from "../../../../helpers/products";
import LabelStock from "../label-stock/label-stock";
import { routes } from "@/routes";
import AddCartButton from "./add-cart-button";
import Link from "next/link";

const ProductCard: FC<Partial<IProduct>> = (product) => {
  const { description, id, name, price, image, stock } = product;
  const placeholderImage = "/images/placeholder.png";

  return (
    <div className="w-full max-w-sm bg-white border border-primary-200 rounded-lg shadow-sm dark:bg-primary-800 dark:border-primary-700 overflow-hidden flex flex-col hover:shadow-md transition">
      <Link href={`${routes.product_detail}/${id}/${name}`}>
        <img
          src={image || placeholderImage}
          alt={name || "Product Image"}
          width={400}
          height={400}
          className="p-8 rounded-t-lg object-cover w-full h-64"
        />

        <div className="px-5 py-4">
          <h5 className="text-xl font-semibold tracking-tight text-primary-900 dark:text-white mb-2">
            {name || "Product Name"}
          </h5>

          <p className="text-sm text-primary-700 dark:text-primary-400 mb-3">
            {description || "Product Description"}
          </p>

          <div className="mb-2">
            <LabelStock stock={stock || 0} />
          </div>

          <span className="text-lg font-bold text-primary-700 dark:text-white">
            ${price ? price.toFixed(2) : "0.00"}
          </span>
        </div>
      </Link>

      {/* Fuera del <Link> */}
      <div className="px-5 pb-4">
        <AddCartButton product={product} />
      </div>
    </div>
  );
};


export default ProductCard;
