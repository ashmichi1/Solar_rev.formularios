import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Home, Rocket, DollarSign, Users, Settings, LogOut, Menu } from 'lucide-react';

const navItems = [
  { name: 'Inicio', icon: Home, path: '/dashboard' },
  { name: 'Iniciativas', icon: Rocket, path: '/dashboard/initiatives' },
  { name: 'Oportunidades', icon: DollarSign, path: '/dashboard/funding-opportunities' },
  { name: 'Usuarios', icon: Users, path: '/dashboard/users' },
  { name: 'Configuración', icon: Settings, path: '/dashboard/settings' },
];

export default function Sidebar({ isOpen, toggleSidebar }) {
  const location = useLocation();

  return (
    <>
      {/* Overlay para móvil */}
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={toggleSidebar}
        />
      )}

      <motion.aside
        className="fixed top-0 left-0 h-full w-64 bg-gradient-to-br from-blue-900 to-purple-900 text-white p-6 z-50 shadow-lg lg:relative lg:translate-x-0"
        initial={false}
        animate={{ x: isOpen ? 0 : '-100%' }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <img src="https://utfs.io/f/2vMRHqOYUHc04glVJ84007fmwyReAgKCraUIWzEDZ6on58JN" alt="Logo" className="h-10 w-10 rounded-full object-cover" />
            <h2 className="text-2xl font-bold">Revolución Solar</h2>
          </div>
          <motion.button
            onClick={toggleSidebar}
            className="lg:hidden p-2 rounded-full hover:bg-white/20 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Menu className="w-6 h-6" />
          </motion.button>
        </div>

        <nav className="space-y-4">
          {navItems.map((item) => (
            <Link to={item.path} key={item.name}>
              <motion.div
                className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-200 ${
                  location.pathname === item.path
                    ? 'bg-purple-700 shadow-md'
                    : 'hover:bg-blue-800'
                }`}
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <item.icon className="w-6 h-6" />
                <span className="text-lg font-medium">{item.name}</span>
              </motion.div>
            </Link>
          ))}
        </nav>

        <motion.button
          className="absolute bottom-6 left-6 right-6 flex items-center gap-4 p-3 rounded-xl bg-red-700 hover:bg-red-800 transition-all duration-200"
          whileHover={{ scale: 1.02, x: 5 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => alert('Cerrando sesión... (simulado)')}
        >
          <LogOut className="w-6 h-6" />
          <span className="text-lg font-medium">Cerrar Sesión</span>
        </motion.button>
      </motion.aside>
    </>
  );
}