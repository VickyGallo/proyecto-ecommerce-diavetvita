"use client"

import { useCartContext } from "@/context/cartContext";
import React from "react";
import ProductCartCard from "./product-cart-card";
import Loader from "@/components/ui/loader/loader";

const ProductCardList = () => {
  const { cart, priceTotal } = useCartContext();

  if (cart === null) {
    return <Loader />;
  }

  return (
    <>
      <ul className="space-y-4">
        {cart?.map((product) => (
          <ProductCartCard key={product?.id} {...(product || null)} />
        ))}
      </ul>
      <h2>Total: ${priceTotal()}</h2>
    </>
  );
};

export default ProductCardList;
