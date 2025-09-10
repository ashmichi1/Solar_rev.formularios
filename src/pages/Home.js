import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, DollarSign, Users, Lightbulb } from 'lucide-react';

export default function Home() {
  const stats = [
    { label: 'Iniciativas Activas', value: '124', icon: Rocket, color: 'from-blue-500 to-blue-600' },
    { label: 'Oportunidades de Financiamiento', value: '38', icon: DollarSign, color: 'from-green-500 to-green-600' },
    { label: 'Usuarios Registrados', value: '1,567', icon: Users, color: 'from-purple-500 to-purple-600' },
    { label: 'Proyectos Financiados', value: '72', icon: Lightbulb, color: 'from-yellow-500 to-yellow-600' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Bienvenido al Panel de Administración</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 text-white shadow-lg flex flex-col items-start`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.03, rotate: 1 }}
          >
            <div className="flex items-center justify-between w-full mb-4">
              <stat.icon className="w-10 h-10 opacity-70" />
              <span className="text-4xl font-extrabold">{stat.value}</span>
            </div>
            <p className="text-lg font-semibold">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Actividad Reciente</h2>
        <ul className="space-y-4">
          <motion.li 
            className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Rocket className="w-6 h-6 text-blue-500" />
            <p className="text-gray-700"><span className="font-semibold">Nueva Iniciativa:</span> "Proyecto Solar Urbano" agregada por Juan Pérez.</p>
          </motion.li>
          <motion.li 
            className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <DollarSign className="w-6 h-6 text-green-500" />
            <p className="text-gray-700"><span className="font-semibold">Nueva Oportunidad:</span> "Convocatoria Energías Limpias 2024" publicada.</p>
          </motion.li>
          <motion.li 
            className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Users className="w-6 h-6 text-purple-500" />
            <p className="text-gray-700"><span className="font-semibold">Nuevo Usuario:</span> María García se ha registrado.</p>
          </motion.li>
        </ul>
      </div>
    </motion.div>
  );
}