import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 dark:bg-gray-900 text-white p-6 mt-auto shadow-inner">
      <div className="container mx-auto text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} Mi Tienda Online. Todos los derechos reservados.</p>
        <div className="flex justify-center space-x-4 mt-2">
          <a href="#" className="hover:text-white transition duration-200">Privacidad</a>
          <a href="#" className="hover:text-white transition duration-200">Términos</a>
          <a href="#" className="hover:text-white transition duration-200">Contacto</a>
        </div>
      </div>
    </footer>
  );
}
