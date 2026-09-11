export const perfil = {
  nombre: "Josue Delgadillo Zorrilla",
  rol: "Desarrollador Full-Stack",
  ubicacion: "Santo Domingo, RD",
  disponible: true,
  bio: "Desarrollador Full Stack apasionado por crear aplicaciones web modernas con React, ASP.NET Core, C# y bases de datos SQL y NoSQL. Me enfoco en desarrollar soluciones escalables, escribir código limpio y ofrecer experiencias de usuario intuitivas.",
  usuarioGithub: "Jossdel",
  email: "josuedelgadil01@email.com",
  linkedin: "linkedin.com/in/josuedelgadillozorrilla/",
};

export const experiencia = [
  {
    id: "e1",
    puesto: "Desarrollador Backend",
    empresa: "Freelance",
    periodo: "2025 — Presente",
    logros: [
      "Desarrollé APIs REST utilizando C#, ASP.NET Core, Node.js y Express.js.",
      "Diseñé e implementé servicios backend, lógica de negocio y operaciones CRUD.",
      "Integré y gestioné bases de datos SQL y NoSQL utilizando Entity Framework Core y Prisma.",
      "Implementé autenticación, autorización y validación siguiendo buenas prácticas de desarrollo.",
      "Integré y consumí APIs de inteligencia artificial para incorporar funcionalidades basadas en IA.",
      "Utilicé Docker para la configuración y ejecución de entornos de desarrollo y servicios backend.",
    ],
  },
];

// imagenes: array de "fotos" por proyecto.
// imagen: import real de la foto (ver imports arriba). Si el proyecto todavía no tiene fotos, se omite este campo.
// tono: se usa SOLO como respaldo mientras no exista la imagen real.
// nota: texto opcional que aparece sobre la foto.
export const proyectos = [
  {
    id: "p1",
    numero: "01",
    titulo: "StockFlux — Inventory Management System",
    anio: "2026",
    rol: "Backend Developer",
    descripcion:
      "Sistema de gestión de inventario para pequeños negocios, con control de productos, entradas, salidas, ventas, ganancias, alertas de bajo stock y análisis mediante IA.",
    tags: [
      "ASP.NET Core",
      "C#",
      "Entity Framework Core",
      "SQLite",
      "Gemini AI",
    ],
    imagenes: [
      {
        imagen: "/proyectos/StockFlux/image.png",
        nota: "Vista general del dashboard",
      },
      {
        imagen: "/proyectos/StockFlux/image2.png",
        nota: "Control de inventario",
      },
      {
        imagen: "/proyectos/StockFlux/image3.png",
        nota: "Alertas de bajo stock",
      },
    ],
    github: "https://github.com/Jossdel/StockFlux-Backend",
    demo: "#",
    tamano: "grande",
  },

  {
    id: "p2",
    numero: "02",
    titulo: "Nombre del proyecto dos",
    anio: "2024",
    rol: "Frontend",
    descripcion:
      "Dashboard interno con datos en tiempo real para un equipo de operaciones.",
    tags: ["React", "WebSocket"],
    imagenes: [
      {
        tono: "linear-gradient(135deg, #8c5a2d, #d69a5b)",
        nota: "Vista general",
      },
      {
        tono: "linear-gradient(135deg, #6b4320, #b57a3d)",
        nota: "Datos en tiempo real",
      },
    ],
    github: "https://github.com/tu-usuario/proyecto-dos",
    demo: "#",
    tamano: "pequeno",
  },
  {
    id: "p3",
    numero: "03",
    titulo: "Nombre del proyecto tres",
    anio: "2024",
    rol: "Full-Stack",
    descripcion:
      "API pública con autenticación, límites de uso y documentación abierta para desarrolladores externos.",
    tags: ["Express", "Redis", "Docker"],
    imagenes: [
      {
        tono: "linear-gradient(135deg, #2d6b4f, #63b58c)",
        nota: "Documentación de la API",
      },
      {
        tono: "linear-gradient(135deg, #1e4d38, #4d9370)",
        nota: "Panel de autenticación",
      },
    ],
    github: "https://github.com/tu-usuario/proyecto-tres",
    demo: "#",
    tamano: "pequeno",
  },
  {
    id: "p4",
    numero: "04",
    titulo: "Nombre del proyecto cuatro",
    anio: "2023",
    rol: "Frontend",
    descripcion:
      "Sitio de marketing con animaciones cuidadas y tiempos de carga muy bajos.",
    tags: ["Vite", "GSAP"],
    imagenes: [
      {
        tono: "linear-gradient(135deg, #7a2d8c, #b563d6)",
        nota: "Página de inicio",
      },
      {
        tono: "linear-gradient(135deg, #5c1f6b, #9a4db5)",
        nota: "Animaciones GSAP",
      },
      {
        tono: "linear-gradient(135deg, #9a4db5, #c98ee0)",
        nota: "Sección de contacto",
      },
    ],
    github: "https://github.com/tu-usuario/proyecto-cuatro",
    demo: "#",
    tamano: "grande",
  },
];

export const habilidades = [
  "C#",
  "ASP.NET Core",
  "React",
  "JavaScript / TypeScript",
  "Entity Framework Core",
  "SQL Server",
  "PostgreSQL",
  "MongoDB",
  "REST APIs",
  "Git & GitHub",
];

// devicon: https://devicon.dev — cambia o agrega según tu stack real
export const tecnologias = [
  {
    nombre: "HTML5",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  },
  {
    nombre: "CSS3",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  },
  {
    nombre: "JavaScript",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  },
  {
    nombre: "TypeScript",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  },
  {
    nombre: "C#",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
  },
  {
    nombre: "React",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  },
  {
    nombre: "Node.js",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  },
  {
    nombre: "PostgreSQL",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  },
  {
    nombre: "Docker",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
  },
  {
    nombre: "Git",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  },
];
