import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Input from '../components/Input';
import Button from '../components/Button';
import { Lock } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');

  const handleResetPassword = () => {
    console.log('Restablecer contraseña para:', email);
    alert(`Se ha enviado un enlace de restablecimiento a ${email} (simulado).`);
  };

  return (
    <AuthLayout title="Olvidó Contraseña" showBackButton>
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <div className="w-24 h-24 bg-white/50 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
          <Lock className="w-12 h-12 text-gray-600" />
        </div>
        <p className="text-gray-600 mb-4">
          ¿Problemas para iniciar sesión?
        </p>
        <p className="text-gray-600 text-sm">
          Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña.
        </p>
      </motion.div>

      <div className="mb-6">
        <Input
          type="email"
          placeholder="Email"
          icon="mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <Button onClick={handleResetPassword} disabled={!email.trim()} className="mb-6">
        Restablecer contraseña
      </Button>

      <Link to="/" className="block text-center text-blue-600 hover:underline font-medium">
        Volver a la página de inicio de sesión
      </Link>
    </AuthLayout>
  );
}