let platillos = [
  {
    id: 1,
    nombre: 'Entrada de la casa',
    descripcion: 'Crujiente de emulsión cítrica y chips',
    precio: 28000,
    imagen: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80'
  },
  {
    id: 2,
    nombre: 'Plato fuerte: Salmon',
    descripcion: 'Salmon glasiado con pure de yuca.',
    precio: 45000,
    imagen: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80'
  }
];

let nextId = 3;

/**
 *  todos los platillos
 */
export function getAllPlatillos() {
  return [...platillos];
}

/**
 * separar platillos por id
 */
export function getPlatilloById(id) {
  return platillos.find(p => p.id === id);
}

/**
 * crear un nuevo platillo
 */
export function createPlatillo(nombre, descripcion, precio, imagen) {
  const nuevoPlatillo = {
    id: nextId++,
    nombre,
    descripcion,
    precio: parseFloat(precio),
    imagen
  };
  platillos.push(nuevoPlatillo);
  return nuevoPlatillo;
}

/**
 * actualizar un platillo
 */
export function updatePlatillo(id, nombre, descripcion, precio, imagen) {
  const index = platillos.findIndex(p => p.id === id);
  if (index === -1) {
    return false;
  }
  
  platillos[index] = {
    id,
    nombre,
    descripcion,
    precio: parseFloat(precio),
    imagen
  };
  return true;
}

/**
 * eliminar un platillo
 */
export function deletePlatillo(id) {
  const index = platillos.findIndex(p => p.id === id);
  if (index === -1) {
    return false;
  }
  
  platillos.splice(index, 1);
  return true;
}

/**
 * buscar platillos por nombre
 */
export function searchPlatillos(query) {
  if (!query) {
    return getAllPlatillos();
  }
  
  const lowerQuery = query.toLowerCase();
  return platillos.filter(p => 
    p.nombre.toLowerCase().includes(lowerQuery) ||
    p.descripcion.toLowerCase().includes(lowerQuery)
  );
}