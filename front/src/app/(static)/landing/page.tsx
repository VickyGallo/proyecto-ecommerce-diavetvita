// front/src/app/page.tsx
import React from "react";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary-50 dark:bg-gray-900 font-inter">
      <div className="container mx-auto flex flex-col md:flex-row bg-white dark:bg-gray-800 rounded-xl shadow-2xl overflow-hidden max-w-6xl my-8">
        <div className="md:w-1/2 p-8 md:p-16 flex flex-col justify-center text-center md:text-left">
          <p className="text-sm md:text-base text-secondary-600 dark:text-gray-400 uppercase tracking-widest mb-2">
            Diabetvita te acompaña
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold text-primary-800 dark:text-white leading-tight mb-4"></h1>
          <p className="text-lg md:text-xl text-secondary-700 dark:text-gray-300 mb-8">
            Información, consejos y recursos para una vida plena y saludable.
          </p>
          <Link href="/" passHref>
            <Button
              label="Explorar Artículos"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition duration-300 ease-in-out transform hover:scale-105 md:w-auto"
            />
          </Link>
        </div>

        <div className="md:w-1/2 relative h-64 md:h-auto">
          <Image
            src="https://ik.imagekit.io/adiiqr0k8/Diabetes/landing_page.jpg?updatedAt=1752071168279"
            alt="Diabetvita - Artículos para Diabéticos"
            layout="fill"
            objectFit="cover"
            className="rounded-r-xl md:rounded-l-none"
            priority
          />
        </div>
      </div>
    </div>
  );
}
