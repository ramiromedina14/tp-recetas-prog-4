import React, { useContext, useState } from 'react';
import { ObjectsContext } from '../../contexts/ObjectsContext';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  IconButton,
  Chip,
} from '@mui/material';
import { Delete, Edit } from '@mui/icons-material';
import { MiBoton } from '../MiBoton';

export const ObjectsList = () => {
  const { objects, addObject, updateObject, deleteObject } = useContext(ObjectsContext);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ nombre: '', descripcion: '', tipo: '' });

  const handleOpenDialog = (object = null) => {
    if (object) {
      setFormData(object);
      setEditingId(object.id);
    } else {
      setFormData({ nombre: '', descripcion: '', tipo: '' });
      setEditingId(null);
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingId(null);
  };

  const handleSave = () => {
    if (editingId) {
      updateObject(editingId, formData);
    } else {
      addObject(formData);
    }
    handleClose();
  };

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este objeto?')) {
      deleteObject(id);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Gestión de Objetos</h2>
        <MiBoton 
          variant="contained" 
          color="primary"
          onClick={() => handleOpenDialog()}
        >
          + Nuevo Objeto
        </MiBoton>
      </Box>

      <TableContainer component={Paper} sx={{ boxShadow: 3 }}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Nombre</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Descripción</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Tipo</TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {objects.map((object) => (
              <TableRow key={object.id} hover>
                <TableCell>{object.nombre}</TableCell>
                <TableCell>{object.descripcion}</TableCell>
                <TableCell>
                  <Chip label={object.tipo} color="primary" variant="outlined" />
                </TableCell>
                <TableCell align="right">
                  <IconButton 
                    size="small" 
                    onClick={() => handleOpenDialog(object)}
                    color="primary"
                  >
                    <Edit />
                  </IconButton>
                  <IconButton 
                    size="small" 
                    onClick={() => handleDelete(object.id)}
                    color="error"
                  >
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingId ? 'Editar utensillos' : 'Nuevo utensillo'}
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <TextField
            autoFocus
            margin="dense"
            label="Nombre"
            type="text"
            fullWidth
            variant="outlined"
            value={formData.nombre}
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Descripción"
            type="text"
            fullWidth
            variant="outlined"
            multiline
            rows={3}
            value={formData.descripcion}
            onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Tipo"
            type="text"
            fullWidth
            variant="outlined"
            value={formData.tipo}
            onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleClose}>Cancelar</Button>
          <MiBoton variant="contained" onClick={handleSave}>
            Guardar
          </MiBoton>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
