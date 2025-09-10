import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Input from '../components/Input';
import Button from '../components/Button';
import { Mail, Lock } from 'lucide-react';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleResetPassword = (e) => {
    e.preventDefault();
    alert(`Se ha enviado un enlace de restablecimiento a ${email}. ¡Revisa tu bandeja de entrada!`);
    navigate('/login');
  };

  return (
    <AuthLayout title="Olvidó Contraseña" showBackButton={true}>
      <div className="text-center mb-6">
        <motion.div
          className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <Lock className="w-10 h-10 text-blue-500" />
        </motion.div>
        <motion.p
          className="text-gray-600 text-sm mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          ¿Problemas para iniciar sesión? Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña.
        </motion.p>
      </div>
      <form onSubmit={handleResetPassword} className="space-y-6">
        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          icon={Mail}
        />
        <Button type="submit" gradient="from-purple-500 to-pink-600">
          Restablecer Contraseña
        </Button>
      </form>
      <motion.button
        onClick={() => navigate('/login')}
        className="text-sm text-gray-600 hover:underline font-medium block text-center mt-6"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Volver a la página de inicio de sesión
      </motion.button>
    </AuthLayout>
  );
};

export default ForgotPasswordPage;