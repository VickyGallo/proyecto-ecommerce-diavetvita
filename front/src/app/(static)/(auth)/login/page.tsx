import React, { useState } from "react";
import Link from "next/link";
import LoginForm from "./components/login-form";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-primary-200 dark:bg-primary-500 font-inter p-4">
      <div className="bg-primary-50 dark:bg-primary-800 p-8 md:p-10 rounded-xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-extrabold text-primary-700 dark:text-white text-center mb-8">
          Login
        </h2>
        <LoginForm />
        <div className="mt-6 text-center text-secondary-700 dark:text-#efd298-400">
          ¿No tienes una cuenta?{" "}
          <Link
            href="/register"
            className="font-medium text-primary-600 hover:text-primary-500"
          >
            Registrarse
          </Link>
        </div>
      </div>
      <div className="min-h-screen flex items-center justify-center gap-10 px-4 md:px-10">
        <img
          src="https://ik.imagekit.io/adiiqr0k8/Diabetes/DiabetVita1.png?updatedAt=1752161868925"
          alt="Logo"
          className="max-w-xs items-center justify-center w-full rounded-xl h-auto object-contain"
        />
      </div>
    </div>
  );
}
