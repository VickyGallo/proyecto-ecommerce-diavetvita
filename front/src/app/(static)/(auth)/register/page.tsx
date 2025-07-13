'use client';

import React, { useState } from 'react';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Función para manejar el envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Reinicia los mensajes de error y éxito
    setError('');
    setSuccessMessage('');

    // Validaciones
    if (!name || !email || !password || !confirmPassword) {
      setError('Por favor, completa todos los campos.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    if (password.length < 6) {
        setError('La contraseña debe tener al menos 6 caracteres.');
        return;
    }

    // Registro al usuario.
    // Simulacion de llamada a una API.
    try {
      // Simulación de llamada a la API
      // En un entorno real, tendria que hacer un 'fetch' o 'axios.post' al backend
      console.log('Intentando registrar usuario:', { name, email, password });

      await new Promise(resolve => setTimeout(resolve, 1500));

      // Simulación de respuesta exitosa
      setSuccessMessage('¡Registro exitoso! Ahora puedes iniciar sesión.');
      // Limpia el formulario después del registro exitoso
      setName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');

    } catch (err) {
      // Manejo de errores de la API
      setError('Error al registrar el usuario. Inténtalo de nuevo.');
      console.error('Error de registro:', err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary-200 p-4"> 
      <div className="bg-primary-100 p-8 rounded-2xl shadow-lg w-full max-w-md"> 
        <h2 className="text-3xl font-bold text-center text-#efd298-800 mb-6">Regístrate</h2>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md mb-4" role="alert">
            {error}
          </div>
        )}
        {successMessage && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-md mb-4" role="alert">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-#efd298-700 text-sm font-medium mb-2">Nombre</label>
            <input
              type="text"
              id="name"
              className="shadow-sm appearance-none border rounded-lg w-full py-3 px-4 text-#efd298-700 leading-tight focus:outline-none focus:ring-2 focus:ring-yellow-300"
              placeholder="Tu nombre completo"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="email" className="block text-#efd298-700 text-sm font-medium mb-2">Correo Electrónico</label>
            <input
              type="email"
              id="email"
              className="shadow-sm appearance-none border rounded-lg w-full py-3 px-4 text-#efd298-700 leading-tight focus:outline-none focus:ring-2 focus:ring-yellow-300"
              placeholder="tuemail@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-6">
            <label htmlFor="password" className="block text-#efd298-700 text-sm font-medium mb-2">Contraseña</label>
            <input
              type="password"
              id="password"
              className="shadow-sm appearance-none border rounded-lg w-full py-3 px-4 text-#efd298-700 mb-3 leading-tight focus:outline-none focus:ring-2 focus:ring-yellow-300"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="mb-6">
            <label htmlFor="confirmPassword" className="block text-#efd298-700 text-sm font-medium mb-2">Confirmar Contraseña</label>
            <input
              type="password"
              id="confirmPassword"
              className="shadow-sm appearance-none border rounded-lg w-full py-3 px-4 text-#efd298-700 mb-3 leading-tight focus:outline-none focus:ring-2 focus:ring-yellow-300"
              placeholder="********"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary-500 hover:bg-primary-600 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition duration-300 ease-in-out"
          >
            Registrarse
          </button>
        </form>

        {/* Enlace para iniciar sesión si ya se tiene una cuenta creada */}
        <p className="text-center text-#efd298-600 text-sm mt-6">
          ¿Ya tienes una cuenta?{' '}
          <a href="/login" className="font-bold text-yellow-600 hover:text-yellow-700">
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
