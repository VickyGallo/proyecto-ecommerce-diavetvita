'use client'; 

import React, { useState } from 'react';
import {EyeIcon, EyeOff} from 'lucide-react';
import Input from '@/components/ui/input';
import Link from 'next/link';


export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const [showpassword, setShowPassword] = React.useState(false);

  const handleShowPassword = () => {
    setShowPassword((prev) => !prev);
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // autenticaciónx
    if (email === 'test@example.com' && password === 'password') {
      setMessage('Inicio de sesión exitoso!');
      // Redireccion al usuario
    } else {
      setMessage('Email o contraseña incorrectos.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary-200 dark:bg-primary-500 font-inter p-4">
      <div className="bg-primary-50 dark:bg-primary-800 p-8 md:p-10 rounded-xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-extrabold text-primary-700 dark:text-white text-center mb-8">
          Login
        </h2>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="email" className="sr-only">
              Ingreso de correo electrónico:
            </label>
            <input
              id="email" 
              name="email"
              type="email"
              autoComplete="email"
              required
              className="appearance-none relative block w-full px-4 py-3 border border-secondary-300 rounded-lg text-secondary-900 placeholder-secondary-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 focus:z-10 sm:text-base transition duration-200 ease-in-out"
              placeholder="Ingreso de correo electrónico:"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="password" className="sr-only">
              Ingreso de contraseña:
            </label>
            <input
              id="password"
              name="password"
              type={showpassword ? "text" : "password"}
              autoComplete="current-password"
              required
              className="shadow-sm appearance-none border rounded-lg w-full py-3 px-4 text-#efd298-700 mb-3 leading-tight focus:outline-none focus:ring-2 focus:ring-yellow-300"
              placeholder="Ingreso de contraseña:"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              />
              {showpassword ? <EyeOff size={20} /> : <EyeIcon size={20} />}
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-base font-medium rounded-lg text-white bg-primary-500 hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition duration-300 ease-in-out transform hover:scale-105"
            >
              Ingresar
            </button>
          </div>
        </form>

        {message && (
          <p className={`mt-4 text-center text-sm ${message.includes('exitoso') ? 'text-quaternary-600' : 'text-tertiary-600'}`}>
            {message}
          </p>
        )}

        <div className="mt-6 text-center text-secondary-700 dark:text-#efd298-400">
          ¿No tienes una cuenta?{' '}
          <Link href="/register" className="font-medium text-primary-600 hover:text-primary-500">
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
