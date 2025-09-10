import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Edit, Trash, Search, AlertCircle, Lightbulb, DollarSign, BookOpen } from 'lucide-react';

const Dashboard = () => {
  const [initiatives, setInitiatives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const fetchInitiatives = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/initiatives');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setInitiatives(data);
    } catch (e) {
      setError('No pude cargar las iniciativas. ¿Está el backend funcionando?');
      console.error("Error fetching initiatives:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInitiatives();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta iniciativa?')) {
      try {
        const response = await fetch(`http://localhost:3001/api/initiatives/${id}`, {
          method: 'DELETE',
        });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        setInitiatives(initiatives.filter(initiative => initiative.id !== id));
      } catch (e) {
        setError('No pude eliminar la iniciativa. Intenta de nuevo.');
        console.error("Error deleting initiative:", e);
      }
    }
  };

  const filteredInitiatives = initiatives.filter(initiative => {
    const matchesSearch = initiative.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          initiative.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || initiative.type === filterType;
    return matchesSearch && matchesType;
  });

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center text-gray-600 text-xl font-semibold mt-20"
      >
        Cargando iniciativas... ¡La energía renovable no espera!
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
          <AlertCircle className="w-5 h-5" />
        </span>
      </motion.div>
    );
  }

  return (
    <div className="space-y-8">
      <motion.div
        className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row items-center gap-4"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="relative w-full md:w-1/2">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar iniciativas..."
            className="w-full pl-12 pr-4 py-3 rounded-full bg-gray-100 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-3 w-full md:w-1/2 justify-center md:justify-end">
          <motion.button
            onClick={() => setFilterType('all')}
            className={`px-5 py-2 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
              filterType === 'all' ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Lightbulb className="w-5 h-5" /> Todo
          </motion.button>
          <motion.button
            onClick={() => setFilterType('Proyecto')}
            className={`px-5 py-2 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
              filterType === 'Proyecto' ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Lightbulb className="w-5 h-5" /> Proyectos
          </motion.button>
          <motion.button
            onClick={() => setFilterType('Financiamiento')}
            className={`px-5 py-2 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
              filterType === 'Financiamiento' ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <DollarSign className="w-5 h-5" /> Financiamiento
          </motion.button>
        </div>
      </motion.div>

      {filteredInitiatives.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-12 text-center shadow-xl mt-8"
        >
          <motion.div
            className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
          >
            <BookOpen className="w-12 h-12 text-blue-500" />
          </motion.div>
          <h3 className="text-2xl font-bold text-gray-800 mb-3">
            ¡Nada por aquí!
          </h3>
          <p className="text-gray-500 font-medium">
            No se encontraron iniciativas que coincidan con tu búsqueda o filtro.
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInitiatives.map((initiative, index) => (
            <motion.div
              key={initiative.id}
              className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {initiative.imageUrl && (
                <div className="mb-4 rounded-2xl overflow-hidden aspect-video">
                  <img
                    src={initiative.imageUrl}
                    alt={initiative.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {initiative.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4 flex-grow">
                {initiative.description.substring(0, 100)}...
              </p>
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-semibold">
                  {initiative.type}
                </span>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-semibold">
                  {initiative.status}
                </span>
              </div>
              <div className="flex justify-end gap-3 mt-auto">
                <Link to={`/edit/${initiative.id}`}>
                  <motion.button
                    className="p-3 rounded-full bg-amber-100 text-amber-600 hover:bg-amber-200 transition-colors duration-200"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Edit className="w-5 h-5" />
                  </motion.button>
                </Link>
                <motion.button
                  onClick={() => handleDelete(initiative.id)}
                  className="p-3 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition-colors duration-200"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Trash className="w-5 h-5" />
                </motion.button>
                <Link to={`/initiative/${initiative.id}`}>
                  <motion.button
                    className="p-3 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors duration-200"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    Ver más
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;