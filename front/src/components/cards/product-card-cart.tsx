import React, { FC } from "react";
import { categories } from "../../../helpers/categories";
import { IProduct } from "../../../helpers/products";
import Button from "../ui/button";
import { colors } from "../../styles/colors";
const { $primary500, $primary200, $primary300, $primary400 } = colors;

const ProductCardCart: FC<Partial<IProduct>> = ({
  id,
  name,
  description,
  price,
  image,
  stock,
  categoryId,
}) => {
  const currentCategory = categories.find(
    (category) => category.id === categoryId
  );

  //MOBILE FIRST
  // Estilos sin modificaciones de breackdown es del tamaño mas pequeño en adelante
  //bg-red-100
  //sm:bg-blue-1

  const categoryLabelColor: Record<string, string> = {
    1: $primary500,
    2: $primary200,
    3: $primary300,
    4: $primary400,
  };

  return (
    <div className="flex gap-4 w-full flex-col sm:flex-row hover:bg-primary-200 items-center justify-between p-4 border rounded-lg bg-white shadow-sm">
      <div className="flex-[.1] h-48">
        <img
          src={image || "/images/placeholder.png"}
          alt={name || "Product Image"}
          className="w-full h-48 object-cover rounded-lg mb-4"
        />
      </div>
      <div className="flex-[.2]">
        <span style={{ backgroundColor: categoryLabelColor[categoryId || 1] }}>
          {currentCategory?.name || "Categoria"}
        </span>
        {/* <span>{categories.find(c =>c.id === categoryId)?.name || 'Categoria'}</span> */}
        <h3 className="text-[20px] text-[#431c05] !text-primary-500">{name}</h3>
        <p>{description}</p>
        <p>${price?.toFixed(2) || "0.00"}</p>
        <p>Stock: {(stock || 0) - 1} Hay mas unidades en Stock</p>
      </div>
      <div className="flex-[.1]">
        <Button label="Eliminar" variant="secondary" className="w-full" />
      </div>
    </div>
  );
};

export default ProductCardCart;
