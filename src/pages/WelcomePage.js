import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <motion.div
        className="relative w-full max-w-md bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/50 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <motion.img
          src="https://utfs.io/f/2vMRHqOYUHc0iPB4nwU3SvywDhA4KtNVcgeG7fQn92ZEUMjCHere is the original image:
"
          alt="Revolución Solar Logo"
          className="w-32 h-32 rounded-full shadow-lg mx-auto mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        />
        <motion.h1
          className="text-4xl font-extrabold text-gray-800 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          Revolución Solar
        </motion.h1>
        <motion.p
          className="text-gray-600 text-lg mb-8 font-medium"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          ENERGÍA LIMPIA, FUTURO BRILLANTE
        </motion.p>

        <div className="space-y-4">
          <Button onClick={() => navigate('/login')} gradient="from-blue-500 to-purple-600">
            Iniciar Sesión
          </Button>
          <Button onClick={() => navigate('/register')} gradient="from-pink-500 to-red-600">
            Crear Cuenta
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default WelcomePage;