"use client";

import React, { FC } from "react";
import Button from "../button";
import Link from "next/link";
import { routes } from "@/routes";
import { useAuthContext } from "@/context/authContext";
import { useCartContext } from "@/context/cartContext";
import Loader from "../loader/loader";
import { useRouter } from "next/navigation";

const AddCartButton : FC<{ product: Partial<IProduct> }> = ({
  product }) => {
const {isAuth} = useAuthContext();
const { addToCart, isProductInCart} = useCartContext();
const router = useRouter();

const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
  e.stopPropagation();
  return addToCart(product)
};

const goToLogin = (e) => {
  e.stopPropagation ()
  router.push(routes.login) 
}

if (!isAuth == null) {
  return <Loader />
}
  
// const isAuthenticated = false;

  if (isAuth === false) {
    return (
      <div>
        <div>
          Por favor,{" "}
          <div
            onClick={goToLogin}
            className="text-primary-500 underline hover:font-medium"
          >
            inicia sesion
          </div>{" "}
          para agregar productos al carrito.
        </div>
      </div>
    );
  };


  return (
    <Button 
    label={isProductInCart(product?.id ||0) ?  "Producto Agregado" : "Agregar al carrito"}
    className="bg-primary-100 hover:bg-primary-500 text-white font-bold rounded-full transition duration-300 ease-in-out transform hover:scale-105" 
    variant={isProductInCart(product?.id|| 0) ? "outline" : "primary"}
    onClick={isProductInCart(product?.id || 0) ? () => null :handleAddToCart}
    disabled={isProductInCart(product?.id || 0)}
    />
  );
};

export default AddCartButton;
