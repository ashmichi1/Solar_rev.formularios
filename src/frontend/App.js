import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import InitiativeDetail from './components/InitiativeDetail';
import AddInitiative from './components/AddInitiative';
import EditInitiative from './components/EditInitiative';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <Navbar />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 py-8 max-w-6xl"
        >
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/initiative/:id" element={<InitiativeDetail />} />
            <Route path="/add" element={<AddInitiative />} />
            <Route path="/edit/:id" element={<EditInitiative />} />
            {/* Aquí podrías añadir más rutas como Login, Registro, etc. si las necesitas */}
          </Routes>
        </motion.div>
      </div>
    </Router>
  );
}