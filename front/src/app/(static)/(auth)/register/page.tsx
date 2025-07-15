import React from "react";
import RegisterForm from "./register-form";

const RegisterPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-primary-200 p-4">
      <div className="bg-primary-100 p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-#efd298-800 mb-6">
          Regístrate
        </h2>
        <RegisterForm />
        {/* Enlace para iniciar sesión si ya se tiene una cuenta creada */}
        <p className="text-center text-#efd298-600 text-sm mt-6">
          ¿Ya tienes una cuenta?{" "}
          <a
            href="/login"
            className="font-bold text-yellow-600 hover:text-yellow-700"
          >
            Inicia Sesión
          </a>
        </p>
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
};

export default RegisterPage;
