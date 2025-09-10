// Este es nuestro "simulador" de base de datos en memoria.
// En un proyecto real, aquí te conectarías a una base de datos de verdad (como Supabase, ¡guiño, guiño!).

let initiatives = [
  {
    id: '1',
    title: 'Proyecto Solar Urbano',
    description: 'Instalación de paneles solares en techos de edificios residenciales en Bogotá.',
    type: 'Proyecto',
    status: 'En Ejecución',
    fundingNeeded: 50000,
    contact: 'contacto@solarurbano.com',
    imageUrl: 'https://utfs.io/f/2vMRHqOYUHc04glVJ84007fmwyReAgKCraUIWzEDZ6on58JN'
  },
  {
    id: '2',
    title: 'Convocatoria "Energía para Todos"',
    description: 'Fondo para financiar proyectos de energía renovable en zonas rurales de Colombia.',
    type: 'Financiamiento',
    status: 'Abierta',
    fundingAvailable: 1000000,
    deadline: '2024-12-31',
    contact: 'convocatoria@energia.gov.co',
    imageUrl: 'https://utfs.io/f/2vMRHqOYUHc0iDacy1U3SvywDhA4KtNVcgeG7fQn92ZEUMjCHere'
  },
  {
    id: '3',
    title: 'Investigación en Biocombustibles',
    description: 'Estudio sobre la producción de biocombustibles a partir de residuos agrícolas.',
    type: 'Académico',
    status: 'En Desarrollo',
    fundingNeeded: 200000,
    contact: 'investigacion@universidad.edu.co',
    imageUrl: 'https://utfs.io/f/2vMRHqOYUHc04glVJ84007fmwyReAgKCraUIWzEDZ6on58JN'
  }
];

const generateUniqueId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

const getInitiatives = () => initiatives;

const addInitiative = (initiative) => {
  const newInitiative = { id: generateUniqueId(), ...initiative };
  initiatives.push(newInitiative);
  return newInitiative;
};

const updateInitiative = (id, updatedFields) => {
  const index = initiatives.findIndex(i => i.id === id);
  if (index !== -1) {
    initiatives[index] = { ...initiatives[index], ...updatedFields };
    return initiatives[index];
  }
  return null;
};

const deleteInitiative = (id) => {
  const initialLength = initiatives.length;
  initiatives = initiatives.filter(i => i.id !== id);
  return initiatives.length < initialLength;
};

module.exports = {
  getInitiatives,
  addInitiative,
  updateInitiative,
  deleteInitiative
};