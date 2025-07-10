import React from 'react';
import Image from 'next/image';


export interface ImageHeroProps {
  images: { src: string; alt?: string }[];
}

const ImageHero: React.FC<ImageHeroProps> = ({ images }) => {
  return (
    <div className="relative w-full h-96 overflow-hidden rounded-lg shadow-lg">
      {images.map((image, index) => (
        <div key={index} className="absolute inset-0">
          <Image
            src={image.src}
            alt={image.alt || `Hero Image ${index + 1}`} 
            fill 
            style={{ objectFit: 'cover' }} 
            className="transition-opacity duration-500 ease-in-out"
            />
        </div>
      ))}
    </div>
  );
};

export default ImageHero;
