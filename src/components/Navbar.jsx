import React from 'react';
import { AppBar, Toolbar, Typography, Box, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { Restaurant, Kitchen } from '@mui/icons-material';

export const Navbar = () => {
  return (
    <AppBar 
      position="sticky" 
      sx={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        boxShadow: '0 4px 20px 0 rgba(0, 0, 0, 0.1)',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Restaurant sx={{ fontSize: 32 }} />
          <Typography 
            variant="h5" 
            sx={{ fontWeight: 700, letterSpacing: 1 }}
          >
            Recetas prog IV
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button 
            color="inherit" 
            component={RouterLink}
            to="/"
            sx={{ 
              fontSize: '1rem', 
              fontWeight: 500,
              '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
            }}
          >
            Inicio
          </Button>
          <Button 
            color="inherit" 
            component={RouterLink}
            to="/objects"
            startIcon={<Kitchen />}
            sx={{ 
              fontSize: '1rem', 
              fontWeight: 500,
              '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
            }}
          >
            Objetos
          </Button>
          <Button 
            color="inherit" 
            component={RouterLink}
            to="/receta"
            startIcon={<Restaurant />}
            sx={{ 
              fontSize: '1rem', 
              fontWeight: 500,
              '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
            }}
          >
            Recetas
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
