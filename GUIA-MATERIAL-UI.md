# Guía: Material UI v7

## Introducción

Material UI es una librería de componentes React que implementa Material Design.

## Componentes Comunes

### AppBar y Toolbar
Barra de navegación superior.

```javascript
import { AppBar, Toolbar, Typography } from '@mui/material';

<AppBar>
  <Toolbar>
    <Typography variant="h6">Mi App</Typography>
  </Toolbar>
</AppBar>
```

### Button
Botones estilizados.

```javascript
import { Button } from '@mui/material';

<Button variant="contained" color="primary">
  Click me
</Button>
```

### Card
Contenedor de contenido.

```javascript
import { Card, CardContent } from '@mui/material';

<Card>
  <CardContent>
    Contenido
  </CardContent>
</Card>
```

### Table
Tablas de datos.

```javascript
import { Table, TableHead, TableBody, TableRow, TableCell } from '@mui/material';

<Table>
  <TableHead>
    <TableRow>
      <TableCell>Header</TableCell>
    </TableRow>
  </TableHead>
  <TableBody>
    {/* Rows */}
  </TableBody>
</Table>
```

### Dialog
Modal o diálogo.

```javascript
import { Dialog, DialogTitle, DialogContent } from '@mui/material';

<Dialog open={open} onClose={handleClose}>
  <DialogTitle>Título</DialogTitle>
  <DialogContent>
    Contenido
  </DialogContent>
</Dialog>
```

### Grid
Sistema de grid responsive.

```javascript
import { Grid } from '@mui/material';

<Grid container spacing={2}>
  <Grid item xs={12} md={6}>
    Contenido
  </Grid>
</Grid>
```

## Sistema de Estilos (sx prop)

Material UI usa el prop `sx` para estilos inline.

```javascript
<Box sx={{ 
  p: 2,           // padding
  mb: 3,          // margin-bottom
  bgcolor: 'primary.main',
  '&:hover': {
    bgcolor: 'primary.dark'
  }
}}>
  Contenido
</Box>
```

---

[Documentación oficial](https://mui.com/)
