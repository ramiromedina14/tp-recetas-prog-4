import React from 'react'; 
import { Box, Typography, Card, CardContent, Grid, Button } from '@mui/material'; 
import { useNavigate } from 'react-router-dom'; 
import { Restaurant, Kitchen, Info } from '@mui/icons-material'; 

export const Home = () => {
  const navigate = useNavigate();

  return (
    <Box 
      sx={{
        minHeight: 'calc(100vh - 64px)',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        p: 4,
      }}
    >
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}> 
        <Typography 
          variant="h3" 
          sx={{ fontWeight: 700, mb: 2, textAlign: 'center', color: '#333' }}
        >
          Bienvenido a Recetas prog IV
        </Typography>
        
        <Typography 
          variant="h6" 
          sx={{ 
            textAlign: 'center', 
            mb: 4, 
            color: '#666',
            fontSize: '1.1rem'
          }}
        >
          Gestiona tus recetas y objetos de cocina de forma elegante y eficiente
        </Typography>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={4}>
            <Card 
              sx={{ 
                height: '100%', 
                boxShadow: 3,
                '&:hover': { 
                  transform: 'translateY(-5px)',
                  boxShadow: 5 
                },
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onClick={() => navigate('/receta')}
            >
              <CardContent sx={{ textAlign: 'center', pt: 4 }}>
                <Restaurant sx={{ fontSize: 60, color: '#667eea', mb: 2 }} />
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                  Mis Recetas
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Crea, edita y gestiona tus recetas favoritas
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Card 
              sx={{ 
                height: '100%', 
                boxShadow: 3,
                '&:hover': { 
                  transform: 'translateY(-5px)',
                  boxShadow: 5 
                },
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onClick={() => navigate('/objects')}
            >
              <CardContent sx={{ textAlign: 'center', pt: 4 }}>
                <Kitchen sx={{ fontSize: 60, color: '#764ba2', mb: 2 }} />
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                  Objetos de Cocina
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Inventario de utensilios y equipos
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Card sx={{ boxShadow: 3, bgcolor: '#fff' }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
              ¿Cómo usar?
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Recetas prog</strong> es una aplicación moderna construida con React y Material UI que te permite:
            </Typography>
            <ul>
              <li><Typography variant="body2">Crear y gestionar tus recetas favoritas</Typography></li>
              <li><Typography variant="body2">Llevar control de tus objetos y utensilios de cocina</Typography></li>
              <li><Typography variant="body2">Editar y eliminar registros fácilmente</Typography></li>
              <li><Typography variant="body2">Navegar de forma intuitiva y eficiente</Typography></li>
            </ul>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};
