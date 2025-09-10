import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Menu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AuthLayout = ({ children, title, showBackButton = false, showMenuButton = false }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <motion.div
        className="relative w-full max-w-md bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/50"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="absolute top-6 left-6 right-6 flex justify-between items-center">
          {showBackButton && (
            <motion.button
              onClick={() => navigate(-1)}
              className="p-2 rounded-full bg-white/70 shadow-md text-gray-600 hover:bg-white hover:text-blue-500 transition-all duration-200"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ArrowLeft className="w-6 h-6" />
            </motion.button>
          )}
          {showMenuButton && (
            <motion.button
              className="p-2 rounded-full bg-white/70 shadow-md text-gray-600 hover:bg-white hover:text-blue-500 transition-all duration-200"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Menu className="w-6 h-6" />
            </motion.button>
          )}
        </div>

        <div className="flex flex-col items-center mb-8 mt-16">
          <motion.img
            src="https://utfs.io/f/2vMRHqOYUHc0iPB4nwU3SvywDhA4KtNVcgeG7fQn92ZEUMjCHere is the original image:
"
            alt="Revolución Solar Logo"
            className="w-24 h-24 rounded-full shadow-lg mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          />
          <motion.h2
            className="text-3xl font-bold text-gray-800 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            {title}
          </motion.h2>
        </div>
        {children}
      </motion.div>
    </div>
  );
};

export default AuthLayout;