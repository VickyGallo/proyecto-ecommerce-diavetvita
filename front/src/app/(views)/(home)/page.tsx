'use client';

import React from 'react';
import ImageHero from '../../../components/ImageHero';
import ProductsList from '../(home)/components/products-list'; 

export default function HomePage() {
 return (
  <div>
    <section className="mb-8 w-full items-center justify-center bg-primary-100">
      <ImageHero
        images={[
          { src: '/images/hero1.jpg', alt: 'Imagen de héroe 1' },
          { src: '/images/hero2.jpg', alt: 'Imagen de héroe 2' },
        ]}
      />
    </section>
    <section>
      <ProductsList />
    </section>
  </div>
);

}
