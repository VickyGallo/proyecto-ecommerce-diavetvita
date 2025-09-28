"use client";

import { useCartContext } from "@/context/cartContext";
import React from "react";
import ProductCartCard from "./product-cart-card";
import { Loader } from "lucide-react";
import { toast } from "react-toastify";

const ProductsCardList = () => {
  const { cart, priceTotal } = useCartContext();

  if (cart === null) {
    return <Loader />;
  }

  if (cart && cart.length >= 3) {
     toast.success("Sos un usuario destacado")
  }

  return (
    <>
      <ul>
        {Array.isArray(cart) && cart.length > 0 ? (
          cart.map((product) => (
            <ProductCartCard key={product?.name} {...(product || null)} />
          ))
        ) : (
          <p className="text-sm text-muted-foreground">
            No hay productos en el carrito.
          </p>
        )}
      </ul>
      <h2 className="text-xl font-bold mt-6 p-4">Total: ${priceTotal()}</h2>
    </>
  );
};
export default ProductsCardList;
 