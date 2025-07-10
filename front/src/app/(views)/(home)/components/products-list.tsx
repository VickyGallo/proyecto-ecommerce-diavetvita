import React from "react";
import { products } from "../../../../../helpers/products";
import ProductCard from "@/components/cards/product-card";

const ProductsList = () => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
          {products.map((product) => (
            <ProductCard {...product} key={product.id} />
          ))}
        </div>
    );
};

export default ProductsList;