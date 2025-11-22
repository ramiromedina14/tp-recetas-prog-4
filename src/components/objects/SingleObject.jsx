import React, { useContext } from 'react';
import { ObjectsContext } from '../../contexts/ObjectsContext';
import { useParams } from 'react-router-dom';
import { Card, CardContent, Typography, Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export const SingleObject = () => {
  const { objects } = useContext(ObjectsContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const object = objects.find(obj => obj.id === parseInt(id));

  if (!object) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography>Objeto no encontrado</Typography>
        <Button onClick={() => navigate('/objects')}>Volver a Objetos</Button>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Card sx={{ maxWidth: 500, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h4" gutterBottom>{object.nombre}</Typography>
          <Typography color="textSecondary" gutterBottom>{object.tipo}</Typography>
          <Typography variant="body1">{object.descripcion}</Typography>
          <Button onClick={() => navigate('/objects')} sx={{ mt: 2 }}>
            Volver
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};
