import React from 'react';
import Link from 'next/link'; 
import ImageHero from '../../components/ImageHero'; 

const Card: React.FC<{ title: string; description: string }> = ({ title, description }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 m-4">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-700">{description}</p>
    </div>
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
    <div className="min-h-screen bg-gray-100 font-sans">
  
      <main className="container mx-auto py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">Hola soy el Home</h1>

        <ImageHero images={heroImages} />
        <div className="flex flex-wrap justify-center mt-8">
          <Card title="Card 1" description="This is Card 1" />
          <Card title="Card 2" description="This is Card 2" />
        </div>
      </main>

      <footer className="bg-gray-800 text-white p-6 text-center mt-8">
        <p>© 2025 Diabetvita</p>
        <nav className="mt-2">
          <ul className="flex justify-center space-x-4">
            <li>
              <Link href="/" className="hover:underline">
                INICIO
              </Link>
            </li>
            <li>
              <Link href="/productos" className="hover:underline">
                PRODUCTOS
              </Link>
            </li>
            <li>
              <Link href="/recetas" className="hover:underline">
                RECETAS
              </Link>
            </li>
            <li>
              <Link href="/contacto" className="hover:underline">
                CONTACTO
              </Link>
            </li>
          </ul>
        </nav>
      </footer>
    </div>
  );
};

export default Home;
