import React from 'react';
import { Routes, Route } from 'react-router-dom';
import SearchPage from './Pages/SearchPage';
import SearchResourceComponent from './Components/SearchResourceComponent';
import KnowledgeGraphComponent from './components/KnowledgeGraphComponent';

function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<SearchPage />} />
      <Route path="/result" element={<SearchResourceComponent />} />
      {/* Añade la nueva ruta para el grafo */}
      <Route path="/graph" element={<KnowledgeGraphComponent />} />
    </Routes>
    </>
  );
}

export default App;