import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Lightbulb, DollarSign, Calendar, Mail, Info } from 'lucide-react';

const InitiativeDetail = () => {
  const { id } = useParams();
  const [initiative, setInitiative] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInitiative = async () => {
      try {
        const response = await fetch(`http://localhost:3001/api/initiatives`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const found = data.find(item => item.id === id);
        if (found) {
          setInitiative(found);
        } else {
          setError('Iniciativa no encontrada. ¿Te perdiste en el camino?');
        }
      } catch (e) {
        setError('No pude cargar los detalles de la iniciativa. ¡Qué pena!');
        console.error("Error fetching initiative details:", e);
      } finally {
        setLoading(false);
      }
    };

    fetchInitiative();
  }, [id]);

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center text-gray-600 text-xl font-semibold mt-20"
      >
        Buscando los detalles... ¡Casi lo tenemos!
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mt-8"
        role="alert"
      >
        <strong className="font-bold">¡Error!</strong>
        <span className="block sm:inline"> {error}</span>
        <span className="absolute top-0 bottom-0 right-0 px-4 py-3">
          <Info className="w-5 h-5" />
        </span>
      </motion.div>
    );
  }

  if (!initiative) {
    return null; // O podrías redirigir a una página 404
  }

  return (
    <motion.div
      className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 shadow-xl"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <Link to="/" className="flex items-center text-blue-600 hover:text-blue-800 font-medium mb-6">
        <ArrowLeft className="w-5 h-5 mr-2" /> Volver al listado
      </Link>

      {initiative.imageUrl && (
        <div className="mb-6 rounded-2xl overflow-hidden aspect-video">
          <img
            src={initiative.imageUrl}
            alt={initiative.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <h1 className="text-4xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-blue-600 to-purple-700 bg-clip-text text-transparent">
        {initiative.title}
      </h1>
      <p className="text-gray-700 text-lg mb-6 leading-relaxed">
        {initiative.description}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
          <Lightbulb className="w-6 h-6 text-blue-500" />
          <div>
            <p className="text-gray-500 text-sm">Tipo de Iniciativa</p>
            <p className="text-gray-800 font-semibold">{initiative.type}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
          <Info className="w-6 h-6 text-purple-500" />
          <div>
            <p className="text-gray-500 text-sm">Estado</p>
            <p className="text-gray-800 font-semibold">{initiative.status}</p>
          </div>
        </div>
        {initiative.fundingNeeded && (
          <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
            <DollarSign className="w-6 h-6 text-green-500" />
            <div>
              <p className="text-gray-500 text-sm">Financiamiento Necesario</p>
              <p className="text-gray-800 font-semibold">${initiative.fundingNeeded.toLocaleString()}</p>
            </div>
          </div>
        )}
        {initiative.fundingAvailable && (
          <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
            <DollarSign className="w-6 h-6 text-green-500" />
            <div>
              <p className="text-gray-500 text-sm">Financiamiento Disponible</p>
              <p className="text-gray-800 font-semibold">${initiative.fundingAvailable.toLocaleString()}</p>
            </div>
          </div>
        )}
        {initiative.deadline && (
          <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
            <Calendar className="w-6 h-6 text-orange-500" />
            <div>
              <p className="text-gray-500 text-sm">Fecha Límite</p>
              <p className="text-gray-800 font-semibold">{new Date(initiative.deadline).toLocaleDateString()}</p>
            </div>
          </div>
        )}
        {initiative.contact && (
          <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
            <Mail className="w-6 h-6 text-red-500" />
            <div>
              <p className="text-gray-500 text-sm">Contacto</p>
              <p className="text-gray-800 font-semibold">{initiative.contact}</p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default InitiativeDetail;