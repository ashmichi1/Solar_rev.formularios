import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './Sidebar';
import { Menu } from 'lucide-react';

export default function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AnimatePresence>
        {isSidebarOpen && (
          <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        )}
        {/* Sidebar siempre visible en pantallas grandes */}
        <div className="hidden lg:block">
          <Sidebar isOpen={true} toggleSidebar={() => {}} />
        </div>
      </AnimatePresence>

      <div className="flex-1 flex flex-col">
        {/* Header para móvil */}
        <header className="bg-white shadow-sm p-4 flex items-center justify-between lg:hidden">
          <motion.button
            onClick={toggleSidebar}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Menu className="w-6 h-6 text-gray-700" />
          </motion.button>
          <h1 className="text-xl font-bold text-gray-800">Revolución Solar</h1>
          <img src="https://utfs.io/f/2vMRHqOYUHc04glVJ84007fmwyReAgKCraUIWzEDZ6on58JN" alt="Logo" className="h-8 w-8 rounded-full object-cover" />
        </header>

        <main className="flex-1 p-6 lg:p-8">
          <Outlet /> {/* Aquí se renderizarán las páginas del dashboard */}
        </main>
      </div>
    </div>
  );
}