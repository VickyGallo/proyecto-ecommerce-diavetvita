"use client";

import React, { FC, useEffect, useState } from "react";
import ProductCard from "@/components/ui/product-card/product-card";
import { getProducts } from "@/services/products";
import { IProduct } from "../../../../../helpers/products";

const ProductsListClient: FC = () => {
  const [products, setProducs] = useState<IProduct[]>();

  useEffect(() => {
    const request = async () => {
      const data = await getProducts();
      setProducs(data);
    };
    request();
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
      {products?.map((product) => (
        <ProductCard {...product} key={product.id} />
      ))}
      {!products?.length && <span>No hay productos para mostrar</span>}
    </div>
  );
};

export default ProductsListClient;
