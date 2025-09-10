import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Input from '../components/Input';
import Button from '../components/Button';
import { User, Lock } from 'lucide-react';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    alert('¡Inicio de sesión exitoso! (Esto es solo una simulación)');
    navigate('/'); // Redirige a la página de bienvenida o a un dashboard si existiera
  };

  return (
    <AuthLayout title="Inicio de Sesión" showBackButton={true}>
      <form onSubmit={handleLogin} className="space-y-6">
        <Input
          type="text"
          placeholder="Usuario o Email"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          icon={User}
        />
        <Input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          icon={Lock}
          toggleVisibility={() => setIsPasswordVisible(!isPasswordVisible)}
          isPasswordVisible={isPasswordVisible}
        />
        <motion.button
          type="button"
          onClick={() => navigate('/forgot-password')}
          className="text-sm text-blue-600 hover:underline font-medium block text-right"
          whileHover={{ x: 5 }}
        >
          ¿Olvidaste tu contraseña?
        </motion.button>
        <Button type="submit" gradient="from-blue-500 to-purple-600">
          Iniciar Sesión
        </Button>
      </form>
      <motion.p
        className="text-center text-gray-600 mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        ¿No tienes cuenta?{' '}
        <motion.button
          onClick={() => navigate('/register')}
          className="text-blue-600 hover:underline font-semibold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Regístrate aquí
        </motion.button>
      </motion.p>
    </AuthLayout>
  );
};

export default LoginPage;