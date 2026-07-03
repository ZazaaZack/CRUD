const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'data', 'db.json');

// Leer datos del JSON
const leerDB = () => {
  try {
    const data = fs.readFileSync(dbPath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error al leer la base de datos:', error);
    return { formularios: [], respuestasFormularios: [] };
  }
};

// Escribir datos en JSON
const guardarDB = (data) => {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error al guardar en la base de datos:', error);
    return false;
  }
};

// Generar ID único numérico secuencial
const generarID = () => {
  const db = leerDB();
  const idsExistentes = [];

  const agregarIds = (items) => {
    if (!items || !Array.isArray(items)) return;
    items.forEach((item) => {
      if (typeof item.id === 'number') {
        idsExistentes.push(item.id);
      }
    });
  };

  agregarIds(db.formularios);
  agregarIds(db.respuestasFormularios);

  const maxId = idsExistentes.length > 0 ? Math.max(...idsExistentes) : 0;
  return maxId + 1;
};

module.exports = {
  leerDB,
  guardarDB,
  generarID
};
