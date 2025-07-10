'use client'; 

import React, { useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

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
    <div className="min-h-screen flex items-center justify-center bg-secondary-100 dark:bg-gray-900 font-inter p-4">
      <div className="bg-white dark:bg-gray-800 p-8 md:p-10 rounded-xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-extrabold text-primary-800 dark:text-white text-center mb-8">
          Login form
        </h2>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="email" className="sr-only">
              Enter Email Id
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="appearance-none relative block w-full px-4 py-3 border border-secondary-300 rounded-lg text-secondary-900 placeholder-secondary-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 focus:z-10 sm:text-base transition duration-200 ease-in-out"
              placeholder="Enter Email Id"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="password" className="sr-only">
              Enter Password:
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="appearance-none relative block w-full px-4 py-3 border border-secondary-300 rounded-lg text-secondary-900 placeholder-secondary-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 focus:z-10 sm:text-base transition duration-200 ease-in-out"
              placeholder="Enter Password:"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-base font-medium rounded-lg text-white bg-primary-500 hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition duration-300 ease-in-out transform hover:scale-105"
            >
              Login
            </button>
          </div>
        </form>

        {message && (
          <p className={`mt-4 text-center text-sm ${message.includes('exitoso') ? 'text-quaternary-600' : 'text-tertiary-600'}`}>
            {message}
          </p>
        )}

        <div className="mt-6 text-center text-secondary-700 dark:text-gray-400">
          ¿No tienes una cuenta?{' '}
          <Link href="/auth/register" className="font-medium text-primary-600 hover:text-primary-500">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}
