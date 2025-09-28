import React from "react";
import ImageHero from "../../../components/ImageHero";
import ProductsList from "../(home)/components/products-list";
import { getProducts } from "@/services/products";

// import ProductsListClient from './components/products-list-client';

const getData = async () => {
  const products = await getProducts();

  return {
    products,
  };
};

export default async function HomePage() {
  const { products } = await getData();

  return (
    <div>
      <section className="mb-8 w-full items-center justify-center bg-primary-100">
        <ImageHero
          images={[
            {
              src: "https://ik.imagekit.io/adiiqr0k8/Diabetes/premium_photo.avif?updatedAt=1751597085589",
              alt: "Imagen de héroe 1",
            },
            {
              src: "https://ik.imagekit.io/adiiqr0k8/Diabetes/diabetes2.jpg?updatedAt=1752071166873",
              alt: "Imagen de héroe 2",
            },
            {
              src: "https://ik.imagekit.io/adiiqr0k8/Diabetes/photo-deporte.avif?updatedAt=1751597086146",
              alt: "Imagen de héroe 3",
            },
            {
              src: "https://ik.imagekit.io/adiiqr0k8/Diabetes/diabetes-pen.jpg?updatedAt=1752071166801",
              alt: "Imagen de héroe 4",
            },
          ]}
        />
      </section>
      <section>
        <h2>Productos destacados</h2>
        <ProductsList products={products} />
        {/* <ProductsListClient />  */}
      </section>
      </div>
  );
}
