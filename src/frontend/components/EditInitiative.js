import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Edit, ArrowLeft, AlertCircle } from 'lucide-react';

const EditInitiative = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: '',
    status: '',
    fundingNeeded: '',
    fundingAvailable: '',
    deadline: '',
    contact: '',
    imageUrl: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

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
          setFormData({
            title: found.title || '',
            description: found.description || '',
            type: found.type || 'Proyecto',
            status: found.status || 'En Ejecución',
            fundingNeeded: found.fundingNeeded || '',
            fundingAvailable: found.fundingAvailable || '',
            deadline: found.deadline ? new Date(found.deadline).toISOString().split('T')[0] : '',
            contact: found.contact || '',
            imageUrl: found.imageUrl || ''
          });
        } else {
          setError('Iniciativa no encontrada para editar. ¡Ups!');
        }
      } catch (e) {
        setError('No pude cargar la iniciativa para editar. ¡Qué desastre!');
        console.error("Error fetching initiative for edit:", e);
      } finally {
        setLoading(false);
      }
    };

    fetchInitiative();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!formData.title || !formData.description || !formData.type || !formData.status) {
      setError('Por favor, completa todos los campos obligatorios.');
      return;
    }

    try {
      const response = await fetch(`http://localhost:3001/api/initiatives/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      setSuccess(true);
      setTimeout(() => {
        navigate('/');
      }, 1500); // Redirigir después de 1.5 segundos
    } catch (e) {
      setError('No pude actualizar la iniciativa. ¡Intenta de nuevo, torpe!');
      console.error("Error updating initiative:", e);
    }
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center text-gray-600 text-xl font-semibold mt-20"
      >
        Preparando el formulario de edición...
      </motion.div>
    );
  }

  if (error && !formData.title) { // Show error if initiative not found at all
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
    <motion.div
      className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 shadow-xl"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <Link to="/" className="flex items-center text-blue-600 hover:text-blue-800 font-medium mb-6">
        <ArrowLeft className="w-5 h-5 mr-2" /> Volver al listado
      </Link>

      <h1 className="text-3xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-amber-600 to-orange-700 bg-clip-text text-transparent">
        Editar Iniciativa
      </h1>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6"
          role="alert"
        >
          <strong className="font-bold">¡Error!</strong>
          <span className="block sm:inline"> {error}</span>
          <span className="absolute top-0 bottom-0 right-0 px-4 py-3">
            <AlertCircle className="w-5 h-5" />
          </span>
        </motion.div>
      )}

      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-6"
          role="alert"
        >
          <strong className="font-bold">¡Éxito!</strong>
          <span className="block sm:inline"> Iniciativa actualizada correctamente.</span>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-gray-700 text-sm font-bold mb-2">
            Título <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            placeholder="Título de la iniciativa o convocatoria"
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-gray-700 text-sm font-bold mb-2">
            Descripción <span className="text-red-500">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            placeholder="Describe la iniciativa en detalle"
            required
          ></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="type" className="block text-gray-700 text-sm font-bold mb-2">
              Tipo <span className="text-red-500">*</span>
            </label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="shadow border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              required
            >
              <option value="Proyecto">Proyecto</option>
              <option value="Financiamiento">Financiamiento</option>
              <option value="Académico">Académico</option>
              <option value="Regulatorio">Regulatorio</option>
              <option value="Colaboración">Colaboración</option>
            </select>
          </div>

          <div>
            <label htmlFor="status" className="block text-gray-700 text-sm font-bold mb-2">
              Estado <span className="text-red-500">*</span>
            </label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="shadow border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              required
            >
              <option value="En Ejecución">En Ejecución</option>
              <option value="Abierta">Abierta</option>
              <option value="Cerrada">Cerrada</option>
              <option value="En Desarrollo">En Desarrollo</option>
              <option value="Finalizado">Finalizado</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="fundingNeeded" className="block text-gray-700 text-sm font-bold mb-2">
              Financiamiento Necesario (USD)
            </label>
            <input
              type="number"
              id="fundingNeeded"
              name="fundingNeeded"
              value={formData.fundingNeeded}
              onChange={handleChange}
              className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              placeholder="Ej: 50000"
            />
          </div>

          <div>
            <label htmlFor="fundingAvailable" className="block text-gray-700 text-sm font-bold mb-2">
              Financiamiento Disponible (USD)
            </label>
            <input
              type="number"
              id="fundingAvailable"
              name="fundingAvailable"
              value={formData.fundingAvailable}
              onChange={handleChange}
              className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              placeholder="Ej: 1000000"
            />
          </div>
        </div>

        <div>
          <label htmlFor="deadline" className="block text-gray-700 text-sm font-bold mb-2">
            Fecha Límite (si aplica)
          </label>
          <input
            type="date"
            id="deadline"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          />
        </div>

        <div>
          <label htmlFor="contact" className="block text-gray-700 text-sm font-bold mb-2">
            Contacto
          </label>
          <input
            type="email"
            id="contact"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            placeholder="correo@ejemplo.com"
          />
        </div>

        <div>
          <label htmlFor="imageUrl" className="block text-gray-700 text-sm font-bold mb-2">
            URL de la Imagen
          </label>
          <input
            type="url"
            id="imageUrl"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            placeholder="https://ejemplo.com/imagen.jpg"
          />
        </div>

        <motion.button
          type="submit"
          className="w-full bg-gradient-to-r from-amber-600 to-orange-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Edit className="w-5 h-5" />
          Actualizar Iniciativa
        </motion.button>
      </form>
    </motion.div>
  );
};

export default EditInitiative;