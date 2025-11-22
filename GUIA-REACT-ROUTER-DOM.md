
## Introducción

React Router DOM permite crear navegación SPA (Single Page Application).

## Conceptos Básicos

### BrowserRouter
Envuelve toda la aplicación y habilita el enrutamiento.

```javascript
import { BrowserRouter as Router } from 'react-router-dom';

<Router>
  {/* Rutas aquí */}
</Router>
```

### Routes y Route
Definen qué componente se renderiza para cada ruta.

```javascript
import { Routes, Route } from 'react-router-dom';

<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/objects" element={<Objects />} />
  <Route path="/receta" element={<Receta />} />
</Routes>
```

### Link y useNavigate
Para navegar entre rutas.

```javascript
import { Link, useNavigate } from 'react-router-dom';

// Opción 1: Link
<Link to="/objects">Ir a Objetos</Link>

// Opción 2: useNavigate (programática)
const navigate = useNavigate();
navigate('/objects');
```

### useParams
Obtener parámetros de la URL.

```javascript
import { useParams } from 'react-router-dom';

const { id } = useParams();
```

## En Nuestra Aplicación

Tenemos 3 rutas principales:
- `/` - Página de inicio
- `/objects` - Gestión de objetos
- `/receta` - Gestión de recetas

---

[Documentación oficial](https://reactrouter.com/)
