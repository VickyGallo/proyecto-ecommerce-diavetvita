import Container from "@/components/layout/container";
import Footer from "@/components/layout/footer/footer";
import Navbar from "@/components/layout/navbar/navbar";
import Button from "@/components/ui/button";
import Link from "next/link";
import React from "react";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <Container>
        <div className="min-h-screen flex flex-col items-center justify-center bg-secondary-100 dark:bg-secondary-900 text-secondary-800 dark:text-white p-8">
          <h1 className="text-9xl font-extrabold text-primary-600 dark:text-primary-400 mb-4">
            404
          </h1>
          <h2 className="text-4xl font-bold text-secondary-900 dark:text-white mb-6 text-center">
            Página No Encontrada
          </h2>
          <p className="text-lg text-secondary-700 dark:text-secondary-300 mb-8 text-center max-w-md">
            Lo sentimos, la página que estás buscando no existe o ha sido
            movida.
          </p>
          <Link href="/" passHref>
            <Button
            label="Volver al inicio"
            className="bg-primary-500 hover:bg-primary-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105 text-lg" />
          </Link>
        </div>
      </Container>
      <Footer />
    </>
  );
}
