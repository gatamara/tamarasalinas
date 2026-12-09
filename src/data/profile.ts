// Todo el contenido del sitio vive acá: edita este archivo para actualizar el portafolio.

export const profile = {
  name: "Tamara Salinas",
  role: "Frontend Developer",
  location: "Chile",
  roles: ["Frontend Developer", "Arquitectura hexagonal + MVVM", "TypeScript · React · Vue", "Micro-frontends & Strangler Fig", "Hola Mundo!"],
  summary:
    "Construyo frontends con arquitectura: hexagonal + MVVM, micro-frontends y migración de monolitos con Strangler Fig. TypeScript, del diseño de la arquitectura a producción.",
  email: "dev.tamara29@gmail.com",
  links: {
    github: "https://github.com/gatamara",
    linkedin: "https://linkedin.com/in/gatamara",
    oldPortfolio: "https://gatamara.github.io",
  },
};

/* ---------- Era pre-IA: proyectos hechos a mano ---------- */

export type LegacyProject = {
  id: string;
  file: string; // nombre del "ejecutable" en el escritorio retro
  icon: string;
  title: string;
  description: string;
  tech: string[];
  img: string;
  demo?: string;
  repo?: string;
};

export const legacyProjects: LegacyProject[] = [
  {
    id: "memory",
    file: "memory-cat.exe",
    icon: "🐱",
    title: "Memory Cat",
    description: "Juego de memoria: cartas, parejas, animaciones y gatos. Muchos gatos.",
    tech: ["React", "CSS"],
    img: "/projects/memory-cat.png",
    demo: "https://gatamara.github.io/memorycat/",
    repo: "https://github.com/gatamara/memorycat",
  },
  {
    id: "pokedex",
    file: "pokedex.exe",
    icon: "📕",
    title: "Pokédex",
    description: "Interfaz con información detallada y lista interactiva consumiendo PokeAPI.",
    tech: ["React", "API REST"],
    img: "/projects/pokedex.png",
    demo: "https://gatamara.github.io/pokedex-react/",
    repo: "https://github.com/gatamara/pokedex-react",
  },
  {
    id: "pokegame",
    file: "quien-es-ese.exe",
    icon: "❓",
    title: "¿Quién es ese Pokémon?",
    description: "El clásico juego de adivinar la silueta, consumiendo PokeAPI.",
    tech: ["Vue", "API REST"],
    img: "/projects/pokemon-game.png",
    demo: "https://poke-game-tamara.netlify.app/",
    repo: "https://github.com/gatamara/pokemon-game",
  },
  {
    id: "poketeam",
    file: "poke-team.exe",
    icon: "⚡",
    title: "Team Pokémon",
    description: "Arma tu equipo de 6 Pokémon. Paginación y caché con TanStack Query.",
    tech: ["Vue", "TanStack Query"],
    img: "/projects/pokemon-team.png",
    demo: "https://poketeam-devtamara.netlify.app/#/",
    repo: "https://github.com/gatamara/Pokemon-Team",
  },
  {
    id: "notion",
    file: "notion-app.exe",
    icon: "🗂️",
    title: "Notion app",
    description: "Gestor de proyectos y tareas con estado global en Pinia.",
    tech: ["Vue", "Pinia"],
    img: "/projects/notion-app.png",
    demo: "https://notion-app-tamara.netlify.app/",
    repo: "https://github.com/gatamara/projects-app",
  },
  {
    id: "credit",
    file: "credit-card.exe",
    icon: "💳",
    title: "Credit Card Validator",
    description: "Validador de número de tarjeta con vista previa animada.",
    tech: ["JavaScript", "CSS"],
    img: "/projects/credit-card.png",
    demo: "https://gatamara.github.io/credit-card-validator/",
    repo: "https://github.com/gatamara/credit-card-validator",
  },
  {
    id: "expense",
    file: "gastos.exe",
    icon: "💸",
    title: "Registro de gastos",
    description: "Ingresos, gastos, balance e historial con un medidor animado.",
    tech: ["React"],
    img: "/projects/expense-tracker.png",
    demo: "https://gatamara.github.io/expense-tracker/",
    repo: "https://github.com/gatamara/expense-tracker",
  },
  {
    id: "gif",
    file: "gif-app.exe",
    icon: "🎞️",
    title: "GIF App",
    description: "Buscador de GIFs consumiendo la API de Giphy.",
    tech: ["React", "Custom hooks"],
    img: "/projects/gif-app.png",
    demo: "https://gatamara.github.io/gif-app",
    repo: "https://github.com/gatamara/gif-app",
  },
  {
    id: "indecision",
    file: "indecision.exe",
    icon: "🤷",
    title: "IndecisionApp",
    description: "Chat que responde tus preguntas de sí o no consumiendo una API.",
    tech: ["Vue", "API REST"],
    img: "/projects/indecision.png",
    repo: "https://github.com/gatamara/indecisionApp",
  },
  {
    id: "formik",
    file: "formik.exe",
    icon: "📝",
    title: "Formulario Formik",
    description: "Formulario con validaciones usando la librería Formik.",
    tech: ["React", "Formik"],
    img: "/projects/formik.png",
    demo: "https://gatamara.github.io/form-formik/",
    repo: "https://github.com/gatamara/form-formik",
  },
  {
    id: "patina",
    file: "patina.exe",
    icon: "🛹",
    title: "Patina.cl",
    description: "Plataforma para encontrar y compartir spots, eventos y clases de skate.",
    tech: ["React", "Next.js", "Tailwind"],
    img: "/projects/patina.png",
    demo: "https://patina.cl",
  },
  {
    id: "publicate",
    file: "publicate.exe",
    icon: "📣",
    title: "Publicate.cl",
    description: "Sitio para una agencia de marketing digital.",
    tech: ["React", "Tailwind"],
    img: "/projects/publicate.png",
    demo: "https://publicate.cl",
  },
];

/* ---------- Era actual ---------- */

export const current = {
  role: "Frontend Developer",
  company: "producto SaaS B2B",
  period: "Abr 2025 — Actualidad",
  summary:
    "Responsable técnica del micro-frontend de autenticación y creadora del monorepo de micro-frontends con el que se migra el monolito de forma incremental.",
  highlights: [
    {
      icon: "🔐",
      title: "Login con SSO, de punta a punta",
      text: "AWS Cognito y Amplify con OAuth, user pools dinámicos por empresa, SSO con Google y Microsoft, sesión con cookies y logout federado.",
    },
    {
      icon: "🧩",
      title: "Monorepo de micro-frontends",
      text: "De POC a producción con Turborepo, pnpm y Module Federation para estrangular el monolito módulo a módulo (Strangler Fig), con ADRs y onboarding en menos de 15 minutos.",
    },
    {
      icon: "🏛️",
      title: "Arquitectura hexagonal + MVVM",
      text: "Impulsada en el equipo: dominio, aplicación e infraestructura separados, ViewModels como única puerta a los casos de uso y convivencia con el legacy durante la migración.",
    },
    {
      icon: "🛡️",
      title: "Seguridad y calidad",
      text: "Descifrado HPKE, firma HMAC, remediación SAST. Vitest, Playwright, SonarQube y entorno local dockerizado.",
    },
  ],
  remotes: ["auth", "módulo-a", "módulo-b", "módulo-c"],
};

/* ---------- Stack en órbita ---------- */

export const orbits: string[][] = [
  ["TypeScript", "React", "Vue 3", "Next.js", "Hexagonal"],
  ["MVVM", "Tailwind", "Storybook", "Vitest", "Playwright", "Pinia"],
  ["Strangler Fig", "Module Federation", "Turborepo", "AWS Cognito", "GitHub Actions", "Claude Code"],
];
