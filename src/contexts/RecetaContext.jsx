import React, { createContext, useState, useCallback } from "react";

export const RecetaContext = createContext();

export const RecetaProvider = ({ children }) => {
  const [recetas, setRecetas] = useState([
    {
      id: 1,
      nombre: "Pasta Primavera",
      ingredientes: ["Pasta", "Vegetales frescos", "Aceite de oliva"],
      preparacion: `Cortar los vegetales.
Hervir los fideos durante 10 minutos.
Rehogar los vegetales en aceite.
Mezclar todo.
Servir caliente.`,
      tiempo: 20,
      dificultad: "Fácil",
      imagen:
        "https://comedera.com/wp-content/uploads/sites/9/2022/04/Pastas-primavera-shutterstock_1689065998.jpg",
    },
    {
      id: 2,
      nombre: "Salmón a la Mantequilla",
      ingredientes: ["Salmón", "Mantequilla", "Limón", "Ajo"],
      preparacion: `Seca los filetes de salmón con papel de cocina y sazona ambos lados con sal y pimienta.
Derrite 1-2 cucharadas de mantequilla en una sartén a fuego medio-alto.
Coloca el salmón con la piel hacia abajo y cocina durante 4-5 minutos.
Voltea el salmón, reduce el fuego a medio-bajo, y cocina por 3-5 minutos más, rociándolo con la mantequilla derretida de la sartén.
Retira y sirve inmediatamente.`,
      tiempo: 30,
      dificultad: "Media",
      imagen:
        "https://comedera.com/wp-content/uploads/sites/9/2023/10/shutterstock_590193029.jpg",
    },
  ]);

  const addReceta = useCallback(
    (newReceta) => {
      const id = Math.max(...recetas.map((r) => r.id), 0) + 1;
      setRecetas((prev) => [...prev, { ...newReceta, id }]);
    },
    [recetas]
  );

  const updateReceta = useCallback((id, updatedReceta) => {
    setRecetas((prev) =>
      prev.map((rec) => (rec.id === id ? { ...rec, ...updatedReceta } : rec))
    );
  }, []);

  const deleteReceta = useCallback((id) => {
    setRecetas((prev) => prev.filter((rec) => rec.id !== id));
  }, []);

  // helper para mostrar saltos de línea como <br/>
  const formatPreparacion = useCallback((text) => {
    if (!text) return null;
    return text.split("\n").map((line, idx, arr) => (
      <span key={idx}>
        {line}
        {idx < arr.length - 1 && <br />}
      </span>
    ));
  }, []);

  return (
    <RecetaContext.Provider
      value={{
        recetas,
        addReceta,
        updateReceta,
        deleteReceta,
        formatPreparacion,
      }}
    >
      {children}
    </RecetaContext.Provider>
  );
};
