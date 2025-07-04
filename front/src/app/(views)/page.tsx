"use client";

import React from 'react';
import Image from 'next/image';
import ImageHero from '../../components/ImageHero';
import { products, IProduct } from '../../../helpers/products';

interface CardProps {
  product: IProduct;
}

const Card: React.FC<CardProps> = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-xl p-6 m-4 w-72 flex flex-col items-center text-center transform transition duration-300 hover:scale-105 hover:shadow-2xl">
      <Image
        src={product.image}
        alt={product.name}
        width={180}
        height={180}
        className="rounded-full mb-4 object-cover border-4 border-primary-300" 
        onError={(e) => {
          // Placeholder si la imagen falla
          e.currentTarget.src = 'https://placehold.co/180x180/e0e0e0/ffffff?text=Producto';
        }}
      />
      <h3 className="text-2xl font-bold mb-2 text-primary-800">{product.name}</h3>
      <p className="text-gray-600 text-base mb-3 leading-tight">{product.description}</p>
      <p className="text-primary-600 font-extrabold text-2xl mb-4">${product.price}</p>
      <button className="mt-auto bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 px-6 rounded-full transition duration-300 ease-in-out shadow-lg hover:shadow-xl">
        Ver Producto
      </button>
    </div>
  );
};


interface SectionProps {
  children: React.ReactNode;
  title?: string;
}

const Section: React.FC<SectionProps> = ({ children, title }) => {
  return (
    <section className="my-12 px-4">
      {title && <h2 className="text-4xl font-extrabold text-center text-primary-800 mb-10 tracking-wide">
        {title}
      </h2>}
      <div className="flex flex-wrap justify-center gap-8">
        {children}
      </div>
    </section>
  );
};

const Home: React.FC = () => {
  const heroImages = [
    {
      src: 'https://ik.imagekit.io/adiiqr0k8/Diabetes/photo-deporte.avif?updatedAt=1751597086146',
      alt: 'Cuidado de la Diabetes',
      title: 'Bienestar Integral',
      href: '/cuidado',
    },
    {
      src: 'https://ik.imagekit.io/adiiqr0k8/Diabetes/photo-jugo.avif?updatedAt=1751597085571',
      alt: 'Recetas Saludables',
      title: 'Recetas Deliciosas',
      href: '/recetas',
    },
    {
      src: 'https://ik.imagekit.io/adiiqr0k8/Diabetes/premium_photo.avif?updatedAt=1751597085589',
      alt: 'Nuestros Productos',
      title: 'Productos Diabetvita',
      href: '/productos',
    },
  ];

  return (
    <div className="min-h-screen bg-primary-100 font-sans">
      <main className="container mx-auto py-8">
        <ImageHero images={heroImages} />

        <Section title="Productos Destacados">
          {products.map((product) => (
            <Card key={product.categoryId} product={product} />
          ))}
        </Section>
      </main>
    </div>
  );
};

export default Home;
