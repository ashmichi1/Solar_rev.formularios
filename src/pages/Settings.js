import React from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, User, Bell, Shield } from 'lucide-react';
import Button from '../components/Button';

export default function Settings() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Configuración</h1>
      
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
          <User className="w-7 h-7 text-purple-600" />
          Configuración de Perfil
        </h2>
        <div className="space-y-4 mb-8">
          <div>
            <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Nombre de Usuario</label>
            <input
              type="text"
              id="name"
              defaultValue="AdminRevolucion"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all duration-200"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              id="email"
              defaultValue="admin@revolucionsolar.com"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all duration-200"
            />
          </div>
          <Button className="w-auto px-6 py-3">Guardar Cambios</Button>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
          <Bell className="w-7 h-7 text-green-600" />
          Notificaciones
        </h2>
        <div className="space-y-4 mb-8">
          <div className="flex items-center justify-between">
            <span className="text-gray-700">Recibir notificaciones por email</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" value="" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-700">Notificaciones push en el navegador</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" value="" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
            </label>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
          <Shield className="w-7 h-7 text-red-600" />
          Seguridad
        </h2>
        <div className="space-y-4">
          <Button className="w-auto px-6 py-3 bg-red-500 hover:bg-red-600">Cambiar Contraseña</Button>
          <Button className="w-auto px-6 py-3 bg-red-700 hover:bg-red-800">Eliminar Cuenta</Button>
        </div>
      </div>
    </motion.div>
  );
}