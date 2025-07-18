import React, { FC } from "react";
import styles from "./label-stock.module.css";

interface LabelStockProps {
  stock: number;
}

const LabelStock: FC<LabelStockProps> = ({ stock }) => {
  const stockText = stock > 0 ? `${stock} disponible` : "Sin stock";
  const stockClassName = stock > 0 ? styles.available : styles.outOfStock; // estilos del  CSS Module

  return (
    <p className={`${styles.label} ${stockClassName} text-sm font-medium mb-2`}>
      {" "}
      {/* Aca estoy usando Tailwind*/}
      {stockText}
    </p>
  );
};

export default LabelStock;
