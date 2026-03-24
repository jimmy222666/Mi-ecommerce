# T-SHOP

Una tienda en línea desarrollada con **React + Vite** que consume la API pública [DummyJSON](https://dummyjson.com/) para mostrar un catálogo de productos con filtros, búsqueda y paginación.

---
 Descripción

T-SHOP es una SPA (Single Page Application) que simula una tienda e-commerce. Permite a los usuarios explorar productos, filtrarlos por categoría, buscarlos por nombre, ordenarlos por precio o rating, y ver únicamente los productos con descuento.

###  Funcionalidades

- **Catálogo de productos** con cards que muestran imagen, título, precio, descuento y rating.
- **Buscador** en tiempo real por nombre del producto.
- **Filtro por categoría** con selector desplegable dinámico.
- **Filtro de descuentos** para mostrar solo productos con oferta (≥5%).
- **Ordenamiento** por precio (ascendente/descendente) y por rating.
- **Paginación** de 9 productos por página.
- **Estado de carga** con componente Loader mientras se obtienen los datos.
- **Manejo de errores** si la API no responde.

###  Estructura del proyecto

```
src/
├── assets/
│   └── Icons/          
├── Components/
│   └── Landing/
│       ├── CategoryFilter.jsx   # Selector de categorías
│       ├── DiscountFilter.jsx   # Checkbox de descuentos
│       ├── Loader.jsx           # Mensaje de carga
│       ├── Order.jsx            # Selector de ordenamiento
│       ├── ProductCard.jsx      # Card individual de producto
│       ├── ProductList.jsx      # Lista de productos
│       └── SearchBar.jsx        # Barra de búsqueda
├── Styles/
│   ├── FilterCategory.css
│   ├── GlobalStyles.css
│   ├── Header.css
│   ├── Pages.css
│   ├── ProductCard.css
│   └── Section.css
├── main.jsx
└── ProyectoApp.jsx     # Componente raíz con toda la lógica de estado
```

###  API utilizada

[DummyJSON](https://dummyjson.com/) — API REST pública que provee productos ficticios con datos como precio, categoría, rating y descuento.

- `GET https://dummyjson.com/products` — lista de productos
- `GET https://dummyjson.com/products/categories` — lista de categorías

---

##  Cómo correrlo localmente


### Pasos

1. **Clona el repositorio**

```bash
git clone https://github.com/jimmy222666/Mi-ecommerce.git
cd Proyecto
```

2. **Instala las dependencias**

```bash
npm install
```

3. **Inicia el servidor de desarrollo**

```bash
npm run dev
```

4. **Abre en el navegador**

```
http://localhost:5173
```

### Scripts disponibles

| Comando           | Descripción                          |
|-------------------|--------------------------------------|
| `npm run dev`     | Inicia el servidor de desarrollo     |
| `npm run build`   | Genera el build de producción        |
| `npm run preview` | Previsualiza el build de producción  |

---


### Vista principal — Catálogo

![Vista principal](/Capturas/Prodcuts.png)

### Filtro por categoría

![Filtro por categoría](./Capturas/FiltroCategorias.png)

### Productos con descuento

![Descuentos](./Capturas/SoloDescuento.png)

### Deamas filtros
![Filtros](./Capturas/Filtros.png)

### Barra de Busqueda
![Filtros](./Capturas/BarraBusqueda.png)

---

## 🛠️ Tecnologías

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [DummyJSON API](https://dummyjson.com/)
- CSS puro (sin frameworks)

---

