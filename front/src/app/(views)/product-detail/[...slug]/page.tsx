import React from "react";
import { redirect } from "next/navigation";
import { routes } from "@/routes";
import { getProductById } from "@/services/products";
import AddCartButton from "@/components/ui/product-card/add-cart-button";
import { Params } from "@/types";


export default async function Page({
  params,
}: {
  params: Params<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const id = slug[0];
  const product = await getProductById(id);

  if (!product) return redirect(routes.notFound);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-primary-800 border border-primary-200 dark:border-primary-600 rounded-2xl shadow-sm mt-10">
      <h1 className="text-3xl font-extrabold text-primary-900 dark:text-white text-center mb-6">
        {product.name}
      </h1>

      <div className="flex flex-col md:flex-row gap-8 items-center">
        <img
          src={product.image || "/images/placeholder.png"}
          alt={product.name}
          className="w-full md:w-1/2 object-cover rounded-xl border border-primary-100 dark:border-primary-600"
        />

        <div className="flex-1 space-y-4">
          <p className="text-primary-700 dark:text-primary-300 text-base">
            {product.description}
          </p>

          <div className="text-xl font-bold text-primary-700 dark:text-white">
            ${product.price.toFixed(2)}
          </div>

          <AddCartButton product={product} />
        </div>
      </div>
    </div>
  );
}