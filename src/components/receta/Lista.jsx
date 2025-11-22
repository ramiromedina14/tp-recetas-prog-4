import React, { useContext, useState } from "react";
import { RecetaContext } from "../../contexts/RecetaContext";
import {
  Card,
  CardContent,
  CardActions,
  Grid,
  Box,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Chip,
  IconButton,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { Delete, Edit, Info } from "@mui/icons-material";
import { MiBoton } from "../MiBoton";

export const Lista = () => {
  const { recetas, addReceta, updateReceta, deleteReceta } =
    useContext(RecetaContext);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedReceta, setSelectedReceta] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    ingredientes: [],
    preparacion: "",
    tiempo: 0,
    dificultad: "Fácil",
  });

  const handleOpenDialog = (receta = null) => {
    if (receta) {
      setFormData(receta);
      setEditingId(receta.id);
    } else {
      setFormData({
        nombre: "",
        ingredientes: [],
        preparacion: "",
        tiempo: 0,
        dificultad: "Fácil",
      });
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
      updateReceta(editingId, formData);
    } else {
      addReceta(formData);
    }
    handleClose();
  };

  const handleDelete = (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar esta receta?")) {
      deleteReceta(id);
    }
  };

  const getDifficultyColor = (dificultad) => {
    switch (dificultad) {
      case "Fácil":
        return "success";
      case "Media":
        return "warning";
      case "Difícil":
        return "error";
      default:
        return "default";
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box
        sx={{
          mb: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>Mis Recetas</h2>
        <MiBoton
          variant="contained"
          color="primary"
          onClick={() => handleOpenDialog()}
        >
          + Nueva Receta
        </MiBoton>
      </Box>

      <Grid container spacing={3}>
        {recetas.map((receta) => (
          <Grid item xs={12} sm={6} md={4} key={receta.id}>
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                boxShadow: 2,
                "&:hover": { boxShadow: 4 },
              }}
            >
              <CardContent>
                {receta.imagen && (
                  <Box sx={{ width: "100%", height: 180, overflow: "hidden" }}>
                    <img
                      src={receta.imagen}
                      alt={receta.nombre}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </Box>
                )}
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
                  {receta.nombre}
                </Typography>
                <Box sx={{ mb: 2 }}>
                  <Chip
                    label={`${receta.tiempo} min`}
                    size="small"
                    sx={{ mr: 1 }}
                  />
                  <Chip
                    label={receta.dificultad}
                    color={getDifficultyColor(receta.dificultad)}
                    size="small"
                  />
                </Box>
                <Typography variant="body2" color="textSecondary" noWrap>
                  {receta.preparacion}
                </Typography>
              </CardContent>
              <CardActions sx={{ justifyContent: "flex-end", gap: 1 }}>
                <IconButton
                  size="small"
                  onClick={() => {
                    setSelectedReceta(receta);
                    setDetailOpen(true);
                  }}
                  color="primary"
                >
                  <Info />
                </IconButton>
                <IconButton
                  size="small"
                  onClick={() => handleOpenDialog(receta)}
                  color="primary"
                >
                  <Edit />
                </IconButton>
                <IconButton
                  size="small"
                  onClick={() => handleDelete(receta.id)}
                  color="error"
                >
                  <Delete />
                </IconButton>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingId ? "Editar Receta" : "Nueva Receta"}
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
            onChange={(e) =>
              setFormData({ ...formData, nombre: e.target.value })
            }
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Ingredientes (separados por comas)"
            type="text"
            fullWidth
            variant="outlined"
            value={formData.ingredientes.join(", ")}
            onChange={(e) =>
              setFormData({
                ...formData,
                ingredientes: e.target.value.split(",").map((i) => i.trim()),
              })
            }
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="URL de la imagen"
            type="text"
            fullWidth
            variant="outlined"
            value={formData.imagen || ""}
            onChange={(e) =>
              setFormData({ ...formData, imagen: e.target.value })
            }
            sx={{ mb: 2 }}
          />

          <TextField
            margin="dense"
            label="Preparación"
            type="text"
            fullWidth
            variant="outlined"
            multiline
            rows={4}
            value={formData.preparacion}
            onChange={(e) =>
              setFormData({ ...formData, preparacion: e.target.value })
            }
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Tiempo (minutos)"
            type="number"
            fullWidth
            variant="outlined"
            value={formData.tiempo}
            onChange={(e) =>
              setFormData({ ...formData, tiempo: parseInt(e.target.value) })
            }
            sx={{ mb: 2 }}
          />
          <TextField
            select
            margin="dense"
            label="Dificultad"
            fullWidth
            variant="outlined"
            value={formData.dificultad}
            onChange={(e) =>
              setFormData({ ...formData, dificultad: e.target.value })
            }
            SelectProps={{
              native: true,
            }}
          >
            <option value="Fácil">Fácil</option>
            <option value="Media">Media</option>
            <option value="Difícil">Difícil</option>
          </TextField>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleClose}>Cancelar</Button>
          <MiBoton variant="contained" onClick={handleSave}>
            Guardar
          </MiBoton>
        </DialogActions>
      </Dialog>

      <Dialog
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>{selectedReceta?.nombre}</DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
            Ingredientes:
          </Typography>
          <List dense>
            {selectedReceta?.ingredientes.map((ing, idx) => (
              <ListItem key={idx}>
                <ListItemText primary={ing} />
              </ListItem>
            ))}
          </List>
          <Typography
            variant="subtitle2"
            sx={{ fontWeight: 700, mt: 2, mb: 1 }}
          >
            Preparación:
          </Typography>
          <Typography variant="body2">{selectedReceta?.preparacion}</Typography>
          <Box sx={{ mt: 2 }}>
            <Chip label={`${selectedReceta?.tiempo} minutos`} sx={{ mr: 1 }} />
            <Chip label={selectedReceta?.dificultad} color="primary" />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailOpen(false)}>Cerrar</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
