import React from "react";
import CreatOrder from "./component/create-order";
import ProductCardList from "./component/products-cart-list";

const PageCart = () => {
  return (
    <div className="container mx-auto my-4 p-4 border border-primary-200 rounded-lg bg-white shadow-sm">
      <div className="flex justify-between w-full">
        <h1>Mi carrito</h1>
        <CreatOrder />
      </div>
      <ProductCardList />
    </div>
  );
};

export default PageCart;
