import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Box, CssBaseline } from '@mui/material';
import { Navbar } from './components/Navbar';
import { ObjectsProvider } from './contexts/ObjectsContext';
import { RecetaProvider } from './contexts/RecetaContext';
import { Home } from './pages/Home';
import { Objects } from './pages/Objects';
import { Receta } from './pages/Receta';
import './App.css';

function App() {
  return (
    <Router>
      <CssBaseline />
      <ObjectsProvider>
        <RecetaProvider>
          <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar />
            <Box sx={{ flex: 1 }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/objects" element={<Objects />} />
                <Route path="/receta" element={<Receta />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </Box>
          </Box>
        </RecetaProvider>
      </ObjectsProvider>
    </Router>
  );
}

export default App;
