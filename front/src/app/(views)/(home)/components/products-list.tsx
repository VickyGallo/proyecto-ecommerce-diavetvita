"use client";

import React, { FC } from "react";
import { IProduct } from "../../../../../helpers/products";
import ProductCard from "@/components/ui/product-card/product-card";

interface ProductListProps {
  products: IProduct[];
}

const ProductsList: FC<ProductListProps> = ({ products }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
      {products?.map((product) => (
        <ProductCard {...product} key={product.id} />
      ))}
      {!products?.length && <span>No hay productos para mostrar</span>}
    </div>
  );
};

export default ProductsList;
