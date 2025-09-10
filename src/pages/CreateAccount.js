import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AuthLayout from './components/AuthLayout';  // <-- Ajustado
import Input from './components/Input';            // <-- Ajustado
import Button from './components/Button';          // <-- Ajustado
import { Eye, EyeOff } from 'lucide-react';

export default function CreateAccount() {
  const [email, setEmail] = useState('');
  const [nickname, setNickname] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleCreateAccount = () => {
    if (password !== confirmPassword) {
      alert('Las contraseñas no coinciden. ¡A ver si pones atención!');
      return;
    }
    console.log('Creando cuenta con:', { email, nickname, username, password });
    alert('Cuenta creada exitosamente (simulado). ¡Bienvenido a la revolución!');
  };

  const isFormValid = email.trim() && nickname.trim() && username.trim() && password.trim() && confirmPassword.trim();

  return (
    <AuthLayout title="Crea tu cuenta" showBackButton>
      <div className="space-y-6 mb-8">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 border rounded"
        />
        <Input
          type="text"
          placeholder="Apodo"
          icon="user"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
        />
        <Input
          type="text"
          placeholder="Usuario"
          icon="user"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <div className="relative">
          <Input
            type={showPassword ? 'text' : 'password'}
            placeholder="Contraseña"
            icon="lock"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <motion.button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </motion.button>
        </div>
        <div className="relative">
          <Input
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Confirmar contraseña"
            icon="lock"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <motion.button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </motion.button>
        </div>
      </div>

      <Button onClick={handleCreateAccount} disabled={!isFormValid}>
        Crear cuenta
      </Button>
    </AuthLayout>
  );
}
