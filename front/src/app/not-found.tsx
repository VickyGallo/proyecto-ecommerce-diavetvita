import Link from 'next/link';
import React from 'react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white p-8">
      <h1 className="text-9xl font-extrabold text-blue-600 dark:text-blue-400 mb-4">
        404
      </h1>
      <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6 text-center">
        Página No Encontrada
      </h2>
      <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 text-center max-w-md">
        Lo sentimos, la página que estás buscando no existe o ha sido movida.
      </p>
      <Link href="/" passHref>
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105 text-lg">
          Volver al Inicio
        </button>
      </Link>
    </div>
  );
}
