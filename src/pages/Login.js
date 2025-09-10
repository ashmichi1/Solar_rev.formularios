import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Input from '../components/Input';
import Button from '../components/Button';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    // Cargar datos guardados localmente si existen
    const savedUsername = localStorage.getItem('username');
    const savedPassword = localStorage.getItem('password');
    if (savedUsername) setUsername(savedUsername);
    if (savedPassword) setPassword(savedPassword);
  }, []);

  const handleLogin = () => {
    // Aquí iría la lógica de autenticación real
    console.log('Iniciando sesión con:', { username, password });
    // Guardar datos localmente (solo para demostración, no para contraseñas reales)
    localStorage.setItem('username', username);
    localStorage.setItem('password', password);
    alert('Inicio de sesión simulado. Datos guardados localmente.');
  };

  return (
    <AuthLayout>
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <img src="https://utfs.io/f/2vMRHqOYUHc04glVJ84007fmwyReAgKCraUIWzEDZ6on58JN" alt="Revolución Solar Logo" className="h-32 w-32 mx-auto mb-4 object-cover" />
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">Revolución Solar</h1>
        <p className="text-lg text-gray-600 font-semibold">ENERGÍA LIMPIA, FUTURO BRILLANTE</p>
      </motion.div>

      <div className="space-y-6 mb-8">
        <Input
          type="text"
          placeholder="Usuario"
          icon="user"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <Input
          type="password"
          placeholder="Contraseña"
          icon="lock"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <Button onClick={handleLogin} className="mb-4">
        Inicio
      </Button>

      <div className="flex justify-between text-sm font-medium">
        <Link to="/forgot-password" className="text-blue-600 hover:underline">
          ¿Olvidaste tu contraseña?
        </Link>
        <Link to="/create-account" className="text-blue-600 hover:underline">
          Crear cuenta
        </Link>
      </div>
    </AuthLayout>
  );
}