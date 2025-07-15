'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';


export interface ImageHeroProps {
  images: { src: string; alt?: string }[];
}

const ImageHero: React.FC<ImageHeroProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full h-96 overflow-hidden rounded-lg shadow-lg">
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <Image
            src={image.src}
            alt={image.alt || `Hero Image ${index + 1}`}
            fill
            style={{ objectFit: 'cover' }}
            className="w-full h-full"
          />
        </div>
      ))}
    </div>
  );
};

export default ImageHero;