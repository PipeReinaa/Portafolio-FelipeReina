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

    name: "FinBank",

    category: "web",

    image: "Img/uiux/finbank.png",

    pdf: "Doc/uiux-projects/finbank.pdf",

    tools: [
        "Figma",
        "User Research",
        "Wireframes",
        "Prototype"
    ],

    description:
        "FINBANK. es una plataforma bancaria digital que permite gestionar las finanzas personales de forma rápida, segura y sencilla desde cualquier dispositivo."
},

{
    id: 2,

    name: "SUPCO",

    category: "web",

    image: "Img/uiux/supco.png",

    pdf: "Doc/uiux-projects/supco.pdf",

    tools: [
        "Figma",
        "Analytics",
        "Design System",
        "Prototype"
    ],

    description:
        "EMPRESA DE REPUESTOS SUPCO. Aplicación diseñada para facilitar la compra en línea, ofreciendo una experiencia de usuario completa y eficiente"
},

{
    id: 3,

    name: "Nueva EPS",

    category: "web",

    image: "Img/uiux/nuevaeps.png",

    pdf: "Doc/uiux-projects/nuevaeps.pdf",

    tools: [
        "Figma",
        "UI Design",
        "Responsive",
        "Prototype"
    ],

    description:
        "NUEVA EMPRESA PROMOTORA DE SALUD S.A. Plataforma que facilita la gestión administrativa de usuarios y liquidaciones, con funcionalidades de carga masiva"
},

// {
//     id: 4,

//     name: "Fitness App",

//     category: "mobile",

//     image: "Img/uiux/fitness-app.jpg",

//     pdf: "Doc/uiux-projects/fitness-app.pdf",

//     tools: [
//         "UX Research",
//         "Prototype",
//         "Figma"
//     ],

//     description:
//         "Aplicación para seguimiento de actividad física y rutinas personalizadas."
// }

];

/* ============================================
   FRONTEND PROJECTS
   ============================================ */

const frontendProjects = [

{
    id: 1,

    name: "Personal Portfolio",

    image: "Img/frontend/portfolio.jpg",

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

    image: "Img/frontend/weather-app.jpg",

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

    image: "Img/frontend/task-manager.jpg",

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

    image: "Img/frontend/saas.jpg",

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
