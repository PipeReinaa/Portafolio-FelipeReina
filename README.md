# PORTAFOLIO - E. Felipe R. Reina

## UI/UX Designer / Front-End Developer / Integrador de Contenidos Digitales

Portafolio web profesional y funcional con diseño moderno, dark mode, glassmorphism y animaciones suaves.

---

## Estructura del Proyecto

```
PORTAFOLIO/
├── index.html
├── README.md
├── Styles/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
├── js/
│   ├── app.js
│   ├── projects.js
│   ├── viewer.js
│   └── animations.js
├── IMG/
│   ├── profile/
│   ├── projects/
│   ├── uiux/
│   ├── frontend/
│   ├── icons/
│   └── backgrounds/
└── Doc/
    ├── HV.pdf
    ├── uiux-projects/
    └── case-studies/
```

---

## Caracteristicas

- **Diseño moderno y premium** inspirado en Behance, Dribbble y Awwwards
- **Dark Mode** con paleta de colores cuidadosamente seleccionada
- **Responsive** adaptado a todos los dispositivos
- **Glassmorphism** efectos de vidrio en tarjetas y componentes
- **Animaciones suaves** con scroll reveal y hover effects
- **Custom cursor** con efecto de seguimiento
- **Navbar fija** con efecto de blur al hacer scroll
- **Hero Section** con particulas animadas y contadores
- **Sobre mi** con informacion profesional
- **Habilidades** con barras de progreso animadas
- **UI/UX Projects** con filtrado por categoria y modal detallado
- **Front-End Projects** con vista tipo VS Code (HTML, CSS, JS + Preview)
- **Experiencia** con timeline interactivo
- **Contacto** con formulario funcional
- **Descarga de HV** desde el navbar
- **Footer profesional** con navegacion y redes sociales

---

## Secciones

### UI/UX Design
- Proyectos cargados dinamicamente desde `js/projects.js`
- Filtros: Todos, Mobile App, Web Design, Dashboard
- Modal con informacion detallada y boton para abrir PDF
- 6 proyectos de ejemplo incluidos

### Front-End Development
- Proyectos cargados dinamicamente desde `js/projects.js`
- Vista tipo VS Code con:
  - Panel izquierdo: lista de archivos (HTML, CSS, JS)
  - Panel central: editor con resaltado de sintaxis
  - Panel derecho: preview en tiempo real
- Soporte para GitHub, Demo y Pantalla completa
- 3 proyectos de ejemplo con codigo completo

---

## Como usar

1. Abrir `index.html` en cualquier navegador moderno
2. Para agregar nuevos proyectos, editar los arrays en `js/projects.js`
3. Para UI/UX: agregar objetos al array `uiuxProjects`
4. Para Front-End: agregar objetos al array `frontendProjects`

---

## Tecnologias

- HTML5
- CSS3 (Variables, Grid, Flexbox, Animaciones)
- JavaScript Vanilla (ES6+)
- Font Awesome 6
- Google Fonts (Inter, JetBrains Mono)

---

## Personalizacion

### Agregar proyecto UI/UX
```javascript
{
    id: 7,
    name: "Nombre del Proyecto",
    image: "IMG/uiux/proyecto.jpg",
    category: "mobile", // mobile | web | dashboard
    tools: ["Figma", "Sketch"],
    description: "Descripcion del proyecto...",
    pdf: "Doc/uiux-projects/proyecto.pdf",
    featured: false
}
```

### Agregar proyecto Front-End
```javascript
{
    id: 4,
    name: "Nombre del Proyecto",
    image: "IMG/frontend/proyecto.jpg",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    description: "Descripcion del proyecto...",
    code: {
        html: `<!-- Codigo HTML -->`,
        css: `/* Codigo CSS */`,
        javascript: `// Codigo JS`
    },
    demo: "https://demo-url.com",
    github: "https://github.com/usuario/repo",
    featured: false
}
```

---

## Notas

- Las imagenes de placeholder se generan automaticamente si no se encuentra la imagen
- El formulario de contacto muestra un toast de confirmacion (no envia datos reales)
- Los proyectos Front-End se ejecutan en un iframe sandbox para seguridad
- Compatible con Chrome, Firefox, Safari, Edge

---

## Autor

**Alex Rivera** - Diseñador UI/UX & Desarrollador Front-End

---

2024 Alex Rivera. Todos los derechos reservados.
