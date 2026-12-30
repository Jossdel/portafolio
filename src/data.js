// =========================================================
// CONTENIDO DEL PORTAFOLIO — edita aquí, el sitio se actualiza solo.
// Regla: lo que aún no tengas, déjalo en null. Se mostrará como "Pendiente".
// =========================================================

// Rutas de archivos en /public compatibles con GitHub Pages (subdirectorio).
const asset = (ruta) => `${import.meta.env.BASE_URL}${ruta.replace(/^\//, "")}`;

export const perfil = {
  nombre: "Josue Delgadillo",
  nombreCompleto: "Josue Delgadillo Zorrilla",
  rol: "Full Stack Developer",
  ubicacion: "Santo Domingo, RD",
  zonaHoraria: "America/Santo_Domingo",
  descripcion:
    "Desarrollador enfocado en crear aplicaciones web, sistemas empresariales, APIs y soluciones tecnológicas. Me interesa construir productos funcionales, escalables y con excelentes experiencias de usuario.",

  // Indicador de disponibilidad (configurable)
  disponible: true,
  textoDisponible: "Disponible para nuevos proyectos",
  textoNoDisponible: "Sin disponibilidad por ahora",

  usuarioGithub: "Jossdel",
  // Correo en dos partes: no se muestra en la página ni queda escrito entero
  // en el código (protege contra bots de spam). Se arma solo al hacer clic.
  // ⚠ Revisa este correo: "@email.com" parece un dominio de ejemplo.
  correo: { usuario: "josuedelgadil01", dominio: "email.com" },
  linkedin: "https://www.linkedin.com/in/josuedelgadillozorrilla/",
  cv: asset("/resume/josuedelgadillozorrilla.pdf"),
};

// Sección "Sobre mí"
export const sobreMi = {
  titular:
    "Construyo software que resuelve problemas reales: del modelo de datos a la interfaz.",
  parrafos: [
    "Trabajo en todo el ciclo de una aplicación web: diseño de APIs, lógica de negocio, bases de datos e interfaces de usuario.",
    "Me especializo en C# y ASP.NET Core, también trabajo con Node.js y Express, y uso React para el frontend. Priorizo el código limpio, la escalabilidad y las buenas prácticas.",
  ],
  areas: [
    "Desarrollo Full Stack",
    "Creación de APIs REST",
    "Sistemas empresariales",
    "Bases de datos SQL y NoSQL",
    "Integración de inteligencia artificial",
    "Resolución de problemas",
  ],
};

// Proyectos — campos en null = pendiente (se indica en la web).
// imagenes: [{ imagen: asset("/proyectos/..."), nota: "..." }]
// tamano: "grande" (bloque destacado) | "normal" | "ancho"
export const proyectos = [
  {
    id: "stockflux",
    nombre: "StockFlux",
    subtitulo: "Inventory Management System",
    anio: "2026",
    rol: "Full Stack Developer",
    descripcion:
      "Sistema de gestión de inventario para pequeños negocios, con control de productos, entradas, salidas, ventas, ganancias, alertas de bajo stock y análisis mediante IA.",
    tecnologias: [
      "ASP.NET Core",
      "C#",
      "Entity Framework Core",
      "SQLite",
      "Gemini AI",
    ],
    imagenes: [
      { imagen: asset("/proyectos/StockFlux/image.png"), nota: "Vista general del dashboard" },
      { imagen: asset("/proyectos/StockFlux/image2.png"), nota: "Control de inventario" },
      { imagen: asset("/proyectos/StockFlux/image3.png"), nota: "Alertas de bajo stock" },
    ],
    repositorio: "https://github.com/Jossdel/StockFlux-Backend",
    demo: null,
    tamano: "grande",
  },
  {
    id: "facturd",
    nombre: "FactuRD",
    subtitulo: null,
    anio: null,
    rol: null,
    descripcion: null,
    tecnologias: [],
    imagenes: [],
    repositorio: null,
    demo: null,
    tamano: "normal",
  },
  {
    id: "appsi",
    nombre: "Appsi",
    subtitulo: null,
    anio: null,
    rol: null,
    descripcion: null,
    tecnologias: [],
    imagenes: [],
    repositorio: null,
    demo: null,
    tamano: "normal",
  },
  {
    id: "altara-bank",
    nombre: "Altara Bank",
    subtitulo: null,
    anio: null,
    rol: null,
    descripcion: null,
    tecnologias: [],
    imagenes: [],
    repositorio: null,
    demo: null,
    tamano: "ancho",
  },
];

export const experiencia = [
  {
    id: "e1",
    puesto: "Desarrollador Full Stack",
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

// Formación — vacío = se muestra como pendiente.
// Ejemplo: { id: "f1", titulo: "...", institucion: "...", periodo: "..." }
export const formacion = [];

// devicon: https://devicon.dev — cambia o agrega según tu stack real
// categoria: agrupa los íconos en la sección Tecnologías.
export const tecnologias = [
  {
    categoria: "Lenguajes",
    nombre: "C#",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
  },
  {
    categoria: "Lenguajes",
    nombre: "JavaScript",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  },
  {
    categoria: "Lenguajes",
    nombre: "TypeScript",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  },
  {
    categoria: "Lenguajes",
    nombre: "HTML5",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  },
  {
    categoria: "Lenguajes",
    nombre: "CSS3",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  },
  {
    categoria: "Backend",
    nombre: ".NET / ASP.NET Core",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg",
  },
  {
    categoria: "Backend",
    nombre: "Node.js",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  },
  {
    categoria: "Backend",
    nombre: "Express",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
  },
  {
    categoria: "Backend",
    nombre: "EF Core",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dot-net/dot-net-original.svg",
  },
  {
    categoria: "Backend",
    nombre: "Prisma",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg",
  },
  {
    categoria: "Frontend",
    nombre: "React",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  },
  {
    categoria: "Bases de datos",
    nombre: "SQL Server",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg",
  },
  {
    categoria: "Bases de datos",
    nombre: "PostgreSQL",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  },
  {
    categoria: "Bases de datos",
    nombre: "MongoDB",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
  },
  {
    categoria: "Bases de datos",
    nombre: "SQLite",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg",
  },
  {
    categoria: "Herramientas",
    nombre: "Docker",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
  },
  {
    categoria: "Herramientas",
    nombre: "Git",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  },
  {
    categoria: "Herramientas",
    nombre: "GitHub",
    icono:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
  },
];
