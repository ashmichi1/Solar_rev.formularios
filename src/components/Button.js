import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, onClick, className = '', type = 'button', disabled = false, gradient = 'from-blue-400 to-purple-500' }) => {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`w-full py-3 px-6 rounded-full text-white font-semibold text-lg shadow-lg transition-all duration-300 ${
        disabled ? 'bg-gray-300 cursor-not-allowed' : `bg-gradient-to-r ${gradient} hover:shadow-xl hover:scale-105`
      } ${className}`}
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
};

export default Button;