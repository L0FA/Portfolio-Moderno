// Todo el contenido escrito a mano vive acá.
//
// Proyectos: la lista sale sola de GitHub (scripts/sync-github.mjs, corre en cada build y una vez por día en CI).
// Públicos aparecen todos; privados solo si tienen homepage. Las entradas de `proyectos` son una capa encima:
// `gh` es el nombre del repo y todo lo que pongas pisa lo que trae GitHub (title, summary, highlights, tags,
// image, fecha, status, demo). Sin `gh`, la entrada es un proyecto que no está en GitHub.
// Ocultar un proyecto hasta que esté pulido: `oculto: true` acá, o el topic "oculto" en el repo de GitHub.
// `image`: captura 16:9 .webp en src/assets/projects; sin ella se usa la vista previa de GitHub (o un placeholder).
// `fecha` ("AAAA-MM-DD", inicio del proyecto) ordena la grilla; si falta, se usa la creación del repo.
// `esteSitio: true` marca a este portfolio: su "Ver sitio" avisa "Ya estás ahí" en vez de abrir otra pestaña.

export const perfil = {
  nombre: "Santiago López Fabbri",
  rol: "Desarrollador Full Stack",
  ubicacion: "Buenos Aires, Argentina",
  email: "santiagolopez@portfolioslf.com",
  cv: "/CV_SLF.pdf",
  bio: [
    "Soy desarrollador Full Stack, formado en la Universidad Tecnológica Nacional. Construyo productos completos: el modelo de datos, la API, la interfaz y el deploy, y los mantengo después de publicarlos.",
    "Vengo de la administración de datos, y eso se nota en cómo trabajo: cuido la integridad de la información y la seguridad, y busco que cada decisión técnica responda a una necesidad real.",
    "Hoy trabajo principalmente con React, Next.js y Node.js, y llevo esos productos a mobile y escritorio con Expo y Tauri, compartiendo una sola base de código. En paralelo armo landing pages a medida para clientes.",
    "Fuera de eso, construyo proyectos propios para probar tecnologías nuevas y sigo de cerca el diseño digital, que me ayuda a unir lo técnico con lo visual.",
  ],
};

export const redes = [
  { label: "GitHub", href: "https://github.com/L0FA" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/santiago-lopez-fabbri/" },
];

export const proyectos = [
  { gh: "nuestro-rincon", oculto: true }, // privado, nunca se publica
  {
    gh: "TPM",
    title: "TPM+",
    summary:
      "Sitio y plataforma para un estudio creativo musical: landing pública y espacios privados donde cada cliente sigue su proyecto.",
    highlights: [
      "Landing en Astro: React solo en los componentes que necesitan interacción",
      "Login con Clerk y espacios privados por cliente renderizados en el servidor",
      "Cobros por planes (pago único, seña y saldo, cuotas), link de pago y registro en ARS y USD",
    ],
    tags: ["Astro", "React", "Clerk", "Neon", "Tailwind CSS", "shadcn/ui"],
    image: "/projects/tpm.webp",
    status: "Cliente · repo privado",
  },
  {
    gh: "loopmark-saas-boilerplate",
    title: "Loopmark",
    summary:
      "Kit de código para lanzar un SaaS: tienda bilingüe, autenticación propia y un dashboard de feedback de clientes como demo.",
    highlights: [
      "Autenticación sin terceros: contraseñas con scrypt y sesiones en cookies HTTP-only",
      "SQLite nativo de Node en local y Neon Postgres en producción, con la misma capa de datos",
      "17 componentes accesibles sobre Radix, con temas claro y oscuro",
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Neon", "Zod"],
    image: "/projects/loopmark.webp",
  },
  {
    gh: "aprende-programando",
    title: "Aprende Programando",
    fecha: "2026-04-11",
    summary:
      "Plataforma gratuita para aprender programación desde cero, con cursos de Frontend, Backend y Videojuegos.",
    highlights: [
      "Lecciones en Markdown y seguimiento de progreso por estudiante",
      "Sistema de XP y niveles para sostener la constancia",
      "API REST en Express con autenticación JWT y rate limiting",
    ],
    tags: ["Next.js", "React", "Express", "Prisma", "Turso", "Tailwind CSS"],
    image: "/projects/aprende-programando.webp",
  },
  {
    // Privado sin homepage: no aparece hasta que tenga sitio publicado. El texto queda listo para ese momento.
    gh: "Hide",
    title: "Hide",
    fecha: "2026-11-13",
    summary:
      "Red social anónima para iOS, Android y web: cada persona es solo un alias. Una única app hecha con Expo.",
    highlights: [
      "Chats 1 a 1 que se autodestruyen: el servidor fija la caducidad y un cron los borra",
      "Historias de 24 h visibles solo para seguidores, con vistas opcionales",
      "Seguridad en Postgres con RLS, cubierta por tests de privacidad automatizados",
    ],
    tags: ["Expo", "React Native", "Supabase", "PostgreSQL", "Expo Router", "Leaflet"],
    image: "/projects/hide.webp",
    status: "En desarrollo · repo privado",
  },
  {
    gh: "GamersList", // ídem Hide
    title: "GamersList",
    fecha: "2026-09-26",
    summary:
      "App para armar tu lista de videojuegos desde la web, el celular o el escritorio, con un solo backend.",
    highlights: [
      "Búsqueda de juegos en IGDB con RAWG de respaldo; las credenciales viven solo en el backend",
      "Lista personal con notas por juego y autenticación con JWT",
      "Monorepo con Turborepo: web, mobile y escritorio comparten tipos y cliente de API",
    ],
    tags: ["React", "TypeScript", "React Native", "Tauri", "Fastify", "Prisma", "Turborepo"],
    image: "/projects/gamerslist.webp",
    status: "En desarrollo · código privado",
  },
  {
    gh: "L0FAChat",
    title: "L0FAChat",
    fecha: "2026-04-06",
    summary:
      "Chat en tiempo real con salas sincronizadas y reproducción de música compartida entre usuarios.",
    highlights: [
      "Sincronización de salas y mensajes con Socket.io",
      "Persistencia en Turso (SQLite distribuido)",
      "Playlist compartida: todos escuchan lo mismo al mismo tiempo",
    ],
    tags: ["React 19", "Socket.io", "Express", "Turso", "Tailwind CSS 4", "Vite"],
    image: "/projects/l0fachat.webp",
  },
  {
    gh: "popcorn",
    title: "ArgenPelis",
    fecha: "2026-04-18",
    summary:
      "Cartelera de películas y series con tráileres en vivo y dónde ver cada título en Argentina.",
    highlights: [
      "Vista previa con video al pasar el cursor y tráiler a un clic",
      "Plataformas disponibles en Argentina para cada película o serie",
      "Buscador con Ctrl+K, Mi lista y recomendador según el ánimo",
    ],
    tags: ["React 19", "Vite", "Tailwind CSS 4", "shadcn/ui", "Motion", "TMDB API"],
    image: "/projects/argenpelis.webp",
    demo: "https://argenpelis.portfolioslf.com",
  },
  {
    gh: "Portfolio-Moderno",
    title: "Portfolio",
    fecha: "2026-03-30",
    summary:
      "Este sitio. Contenido separado de la presentación para poder sumar proyectos sin tocar componentes.",
    highlights: [
      "Sistema de diseño propio: escala de 4 px, un radio, una paleta",
      "Formulario de contacto con EmailJS y estados de carga y error",
      "Metadatos, Open Graph y diseño responsive",
    ],
    tags: ["React 19", "Vite", "Tailwind CSS 4", "EmailJS"],
    image: "/projects/portfolio.webp",
    esteSitio: true, // "Ver sitio" no navega: avisa "Ya estás ahí"
  },
];

// Para sumar una tecnología: agregá { nombre, icono } en su área. `icono` es el slug de https://simpleicons.org
// (el que figura en la URL del ícono); sin `icono` se muestra solo el nombre.
export const stack = [
  {
    area: "Frontend",
    items: [
      { nombre: "React", icono: "react" },
      { nombre: "Next.js", icono: "nextdotjs" },
      { nombre: "TypeScript", icono: "typescript" },
      { nombre: "JavaScript", icono: "javascript" },
      { nombre: "Tailwind CSS", icono: "tailwindcss" },
      { nombre: "HTML y CSS", icono: "html5" },
    ],
  },
  {
    area: "Mobile y escritorio",
    items: [
      { nombre: "React Native", icono: "react" },
      { nombre: "Expo", icono: "expo" },
      { nombre: "Tauri", icono: "tauri" },
    ],
  },
  {
    area: "Backend",
    items: [
      { nombre: "Node.js", icono: "nodedotjs" },
      { nombre: "Express", icono: "express" },
      { nombre: "Fastify", icono: "fastify" },
      { nombre: "Socket.io", icono: "socketdotio" },
      { nombre: "Prisma", icono: "prisma" },
      { nombre: "JWT", icono: "jsonwebtokens" },
      { nombre: "APIs REST" },
    ],
  },
  {
    area: "Datos",
    items: [
      { nombre: "PostgreSQL", icono: "postgresql" },
      { nombre: "Supabase", icono: "supabase" },
      { nombre: "MySQL", icono: "mysql" },
      { nombre: "MongoDB", icono: "mongodb" },
      { nombre: "SQLite / Turso", icono: "turso" },
      { nombre: "Excel avanzado" },
    ],
  },
  {
    area: "Herramientas",
    items: [
      { nombre: "Git", icono: "git" },
      { nombre: "GitHub Actions", icono: "githubactions" },
      { nombre: "Turborepo", icono: "turborepo" },
      { nombre: "Vite", icono: "vite" },
      { nombre: "Python", icono: "python" },
    ],
  },
  {
    area: "Inteligencia Artificial",
    items: [
      { nombre: "Claude", icono: "claude" },
      { nombre: "Claude Code", icono: "claude" },
      { nombre: "Claude Cowork", icono: "anthropic" },
      { nombre: "Prompting" },
      { nombre: "Desarrollo asistido por IA" },
    ],
  },
];

export const experiencia = [
  {
    period: "2023 — Presente",
    role: "Desarrollador Full Stack Freelance",
    company: "Independiente",
    description:
      "Landing pages a medida para clientes, de la planificación al deploy, y proyectos propios full stack integrando frontend y backend. Part-time, en paralelo con otros trabajos.",
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
  },
  {
    period: "2023 — 2025",
    role: "Administrador de Datos",
    company: "Administración Mabresama (por períodos)",
    description:
      "Administración, documentación y mantenimiento de información sensible en bases de datos locales y en servidor.",
    technologies: ["MySQL", "MongoDB", "AdminProp", "Excel", "Node.js", "Git"],
  },
  {
    period: "2023 — 2024",
    role: "Diplomatura en Desarrollo Web Full Stack",
    company: "Universidad Tecnológica Nacional — FRBA",
    linkedin: "Centro de e-Learning UTN FRBA",
    description: "Formación en desarrollo Front-End y Back-End.",
    technologies: ["React", "TypeScript", "Next.js", "Angular", "Node.js", "Express", "MongoDB", "Python"],
  },
  {
    period: "2022 — 2023",
    role: "Data Entry y mapas virtuales",
    company: "Atom Protect",
    linkedin: "ATOMPROTECT",
    description:
      "Gestión de datos y construcción de mapas de sucursales con la API de Google Maps, optimizando flujos de trabajo y la integridad de la información geoespacial.",
    technologies: ["Google Maps API", "MySQL", "Excel", "Google Sheets", "Python"],
  },
];

// Citas textuales: no editar sin autorización de cada persona.
// `iniciales` (opcional) pisa las calculadas; `destacado: true` ocupa el ancho de las dos columnas.
export const testimonios = [
  {
    quote:
      "Santi nos ayudó a conseguir repercusión con su asesoramiento y ayuda, escuchando nuestras propuestas y nosotros las suyas hasta llegar a un acuerdo económico y de conveniencia que nos sirvió en la exposición del proyecto.",
    author: "Julieta Rodriguez y Benjamin Reynal",
    role: "TPM",
    iniciales: "J·B",
    destacado: true,
  },
  {
    quote:
      "Trabajar con Santiago fue una experiencia excelente. Supo entender nuestras necesidades desde el primer momento y transformar nuestras ideas en un sitio funcional y moderno. Su conocimiento técnico y su capacidad para organizar la información hicieron que todo el proyecto se realizara de forma rápida y eficiente.",
    author: "Pablo Guillermo Lopez",
    role: "Cliente",
  },
  {
    quote:
      "Santiago hizo un trabajo excepcional organizando nuestros mapas globales y creando sucursales de manera eficiente usando la API de Google Maps. Su conocimiento técnico y autonomía hicieron que los procesos que antes eran lentos se agilizaran significativamente.",
    author: "Magalí Gonzalez",
    role: "Atom Protect",
  },
  {
    quote:
      "Santiago se destacó por su organización y precisión en la gestión de nuestra documentación y bases de datos. Su capacidad para sistematizar información y mantener todo actualizado nos facilitó mucho el trabajo diario.",
    author: "Adriana J. Kirzner",
    role: "Administración Mabresama",
  },
  {
    quote:
      "Con Santiago siempre tuvimos la tranquilidad de que los datos estaban correctos y accesibles. Su atención al detalle y rapidez en la gestión de información hicieron que nuestro equipo trabajara de forma más eficiente.",
    author: "Alejandra Kirzner",
    role: "Administración Mabresama",
  },
];
