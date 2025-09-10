import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Rocket, Plus } from 'lucide-react';

const Navbar = () => {
  return (
    <motion.nav
      className="bg-white/80 backdrop-blur-xl shadow-lg py-4 px-6 mb-8"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 14 }}
    >
      <div className="container mx-auto flex justify-between items-center max-w-6xl">
        <Link to="/" className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 15, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Rocket className="w-8 h-8 text-blue-600" />
          </motion.div>
          <span className="text-2xl font-bold text-gray-800 bg-gradient-to-r from-blue-600 to-purple-700 bg-clip-text text-transparent">
            EcoConnect
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <Link to="/add">
            <motion.button
              className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-5 py-2 rounded-full shadow-md hover:shadow-lg transition-all duration-300 flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-5 h-5" />
              <span className="hidden sm:block">Añadir Iniciativa</span>
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;