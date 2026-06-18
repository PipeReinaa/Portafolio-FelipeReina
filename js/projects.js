/* ============================================
   PORTAFOLIO - PROJECT DATA
   Compatible con app.js + viewer.js
   ============================================ */

/* ============================================
   UI/UX PROJECTS
   ============================================ */

const uiuxProjects = [

{
    id: 1,

    name: "Banking Mobile App",

    category: "mobile",

    image: "IMG/uiux/banking-app.jpg",

    pdf: "Doc/uiux-projects/banking-app.pdf",

    tools: [
        "Figma",
        "User Research",
        "Wireframes",
        "Prototype"
    ],

    description:
        "Aplicación bancaria enfocada en seguridad, accesibilidad y experiencia móvil intuitiva."
},

{
    id: 2,

    name: "E-Commerce Dashboard",

    category: "dashboard",

    image: "IMG/uiux/ecommerce-dashboard.jpg",

    pdf: "Doc/uiux-projects/ecommerce-dashboard.pdf",

    tools: [
        "Figma",
        "Analytics",
        "Design System"
    ],

    description:
        "Dashboard administrativo para análisis de ventas, inventario y comportamiento de usuarios."
},

{
    id: 3,

    name: "Restaurant Website",

    category: "web",

    image: "IMG/uiux/restaurant-website.jpg",

    pdf: "Doc/uiux-projects/restaurant-website.pdf",

    tools: [
        "Figma",
        "UI Design",
        "Responsive"
    ],

    description:
        "Diseño de experiencia web para restaurante premium con reservas online."
},

{
    id: 4,

    name: "Fitness App",

    category: "mobile",

    image: "IMG/uiux/fitness-app.jpg",

    pdf: "Doc/uiux-projects/fitness-app.pdf",

    tools: [
        "UX Research",
        "Prototype",
        "Figma"
    ],

    description:
        "Aplicación para seguimiento de actividad física y rutinas personalizadas."
}

];

/* ============================================
   FRONTEND PROJECTS
   ============================================ */

const frontendProjects = [

{
    id: 1,

    name: "Personal Portfolio",

    image: "IMG/frontend/portfolio.jpg",

    github: "https://github.com",

    demo: "https://github.com",

    technologies: [
        "HTML",
        "CSS",
        "JavaScript"
    ],

    description:
        "Portafolio profesional moderno con animaciones, diseño responsive y optimización SEO.",

    code: {

html: `<!DOCTYPE html>
<html>
<head>
<title>Portfolio</title>
</head>
<body>
<h1>My Portfolio</h1>
</body>
</html>`,

css: `body{
font-family:Arial,sans-serif;
padding:2rem;
}`,

js: `console.log("Portfolio loaded");`
    }
},

{
    id: 2,

    name: "Weather App",

    image: "IMG/frontend/weather-app.jpg",

    github: "https://github.com",

    demo: "https://github.com",

    technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "API"
    ],

    description:
        "Aplicación de clima utilizando APIs externas y diseño responsive.",

    code: {

html: `<div id="weather"></div>`,

css: `#weather{
padding:20px;
}`,

js: `fetch("api")
.then(response=>response.json())
.then(data=>console.log(data));`
    }
},

{
    id: 3,

    name: "Task Manager",

    image: "IMG/frontend/task-manager.jpg",

    github: "https://github.com",

    demo: "https://github.com",

    technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "LocalStorage"
    ],

    description:
        "Gestor de tareas con persistencia de datos y filtros dinámicos.",

    code: {

html: `<ul id="tasks"></ul>`,

css: `#tasks{
list-style:none;
}`,

js: `const tasks=[];`
    }
},

{
    id: 4,

    name: "Landing Page SaaS",

    image: "IMG/frontend/saas.jpg",

    github: "https://github.com",

    demo: "https://github.com",

    technologies: [
        "HTML",
        "CSS",
        "JavaScript"
    ],

    description:
        "Landing page optimizada para conversión con animaciones modernas.",

    code: {

html: `<section class="hero"></section>`,

css: `.hero{
height:100vh;
}`,

js: `console.log("Landing");`
    }
}

];

/* ============================================
   GLOBAL EXPORT
   ============================================ */

window.uiuxProjects = uiuxProjects;
window.frontendProjects = frontendProjects;