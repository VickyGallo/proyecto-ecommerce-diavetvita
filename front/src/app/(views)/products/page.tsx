import React from "react";
import { categories } from "../../../../helpers/categories";
import ProductsList from "../(home)/components/products-list";
import { getProductByCategory } from "@/services/products";
import { routes } from "@/routes";
import clsx from "clsx";
import Link from "next/link";

const ProductsPage = async ({
  searchParams,
}: {
  searchParams?: SearchParams<{ category: string }>;
}) => {
  const { category = undefined } = (await searchParams) || {};
  console.log("Category:", category);

  const products = await getProductByCategory(category || "all");

  return (
    <div style={{ display: "flex", gap: "2rem" }}>
      <aside style={{ minWidth: "200px" }}>
        <h2 className="font-bold mb-3"> Categorias </h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li>
            <Link href={routes.products + "?category=all"}>
              <span className={clsx({
                  "font-bold": "all" === category,
                })} > Ver Todas </span> 
            </Link>
          </li>
          {categories.map((curretnCategory) => (
            <li key={category.id}>
              <span
                className={clsx({
                  "font-bold": curretnCategory.id.toLocaleString === category,
                })}
              >
                {curretnCategory.name}
              </span>
              <Link href={routes.products + "?category=${categoryId}"}>
                <span>{category.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>
      <main style={{ flex: 1 }}>
        <h1 className="font-bold mb-3">Products</h1>
        <ProductsList products={products} />
      </main>
    </div>
  );
};

export default ProductsPage;
