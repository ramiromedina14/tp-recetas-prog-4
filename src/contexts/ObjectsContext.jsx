import React, { createContext, useState, useCallback } from 'react';

export const ObjectsContext = createContext();

export const ObjectsProvider = ({ children }) => {
  const [objects, setObjects] = useState([
    { id: 1, nombre: 'Batidora', descripcion: 'Herramienta util de mezcla', tipo: 'Automatica' },
    { id: 2, nombre: 'Manga', descripcion: 'Manga de plastico para decorar postres', tipo: 'Manual' },
  ]);

  const addObject = useCallback((newObject) => {
    const id = Math.max(...objects.map(o => o.id), 0) + 1;
    setObjects(prev => [...prev, { ...newObject, id }]);
  }, [objects]);

  const updateObject = useCallback((id, updatedObject) => {
    setObjects(prev => prev.map(obj => obj.id === id ? { ...obj, ...updatedObject } : obj));
  }, []);

  const deleteObject = useCallback((id) => {
    setObjects(prev => prev.filter(obj => obj.id !== id));
  }, []);

  return (
    <ObjectsContext.Provider value={{ objects, addObject, updateObject, deleteObject }}>
      {children}
    </ObjectsContext.Provider>
  );
};
