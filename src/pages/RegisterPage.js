import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import Input from '../components/Input';
import Button from '../components/Button';
import { Mail, User, Lock, Circle } from 'lucide-react';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    role: '',
    password: '',
    confirmPassword: ''
  });
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Las contraseñas no coinciden. ¡Revisa bien!');
      return;
    }
    alert('¡Cuenta creada con éxito! (Esto es solo una simulación)');
    console.log('Datos de registro:', formData);
    navigate('/login');
  };

  const roles = [
    { value: '', label: 'Selecciona tu rol' },
    { value: 'inversionista', label: 'Inversionista' },
    { value: 'inversionista_premium', label: 'Inversionista Premium' },
    { value: 'administrador', label: 'Administrador' },
    { value: 'emprendedor', label: 'Emprendedor' },
    { value: 'emprendedor_premium', label: 'Emprendedor Premium' }
  ];

  return (
    <AuthLayout title="Crea tu cuenta" showBackButton={true}>
      <form onSubmit={handleRegister} className="space-y-6">
        <Input
          type="text"
          name="first_name"
          placeholder="Nombre"
          value={formData.first_name}
          onChange={handleChange}
          icon={User}
        />
        <Input
          type="text"
          name="last_name"
          placeholder="Apellido"
          value={formData.last_name}
          onChange={handleChange}
          icon={User}
        />
        <Input
          type="email"
          name="email"
          placeholder="Correo electrónico"
          value={formData.email}
          onChange={handleChange}
          icon={Mail}
        />
        <motion.div
          className="relative w-full"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              <Circle className="w-5 h-5" />
            </div>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-5 py-3 bg-white/80 border border-gray-200 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all duration-200 text-gray-800 placeholder-gray-400 pl-12 appearance-none"
              required
            >
              {roles.map(role => (
                <option key={role.value} value={role.value} disabled={role.value === ''}>
                  {role.label}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        </motion.div>
        <Input
          type="password"
          name="password"
          placeholder="Contraseña"
          value={formData.password}
          onChange={handleChange}
          icon={Lock}
          toggleVisibility={() => setIsPasswordVisible(!isPasswordVisible)}
          isPasswordVisible={isPasswordVisible}
        />
        <Input
          type="password"
          name="confirmPassword"
          placeholder="Confirmar Contraseña"
          value={formData.confirmPassword}
          onChange={handleChange}
          icon={Lock}
          toggleVisibility={() => setIsConfirmPasswordVisible(!isConfirmPasswordVisible)}
          isPasswordVisible={isConfirmPasswordVisible}
        />
        <Button type="submit" gradient="from-pink-500 to-red-600">
          Crear Cuenta
        </Button>
      </form>
      <motion.p
        className="text-center text-gray-600 mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        ¿Ya tienes cuenta?{' '}
        <motion.button
          onClick={() => navigate('/login')}
          className="text-blue-600 hover:underline font-semibold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Inicia Sesión
        </motion.button>
      </motion.p>
    </AuthLayout>
  );
};

export default RegisterPage;