import React from "react";
import CreatOrder from "./component/create-order";
import ProductsCardList from "./component/products-cart-list";

const PageCart = () => {
  return (
    <div className="mx-auto my-8 p-8 border border-primary-200 rounded-lg bg-white shadow-sm">
      <div className="flex justify-between w-full">
        <h1>Mi carrito</h1>
        <CreatOrder />
      </div>
      <ProductsCardList />
    </div>
  );
};

export default PageCart;
