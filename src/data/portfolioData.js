export const heroData = {
  statusTag: "DISPONIBLE PARA OPORTUNIDADES",
  name: "Miguel Ángel",
  lastName: "Jiménez Fajardo",
  roleTitle: "Desarrollador de Software Full Stack Junior",
  description:
    "Especializado en REST APIs, automatización de procesos corporativos e integraciones LDAP / Active Directory con PHP, Laravel 12 y React.",
  avatarUrl:
    "https://www.gifsanimados.org/data/media/198/rana-imagen-animada-0015.gif",
};

export const aboutData = {
  tag: "PERFIL ADSO SENA",
  subtitle:
    "Desarrollador enfocado en soluciones corporativas, backend robusto y arquitectura limpia.",
  bio: `Tecnólogo en Análisis y Desarrollo de Software (ADSO) por el SENA, enfocado en construir herramientas web escalables que resuelven necesidades operativas reales.\n\nCuento con experiencia profesional en Corporación OB / El Orbe diseñando e implementando sistemas de automatización corporativa con Laravel 12, React y SQL Server 2025. He modernizado plataformas de evaluación de desempeño hacia REST APIs desacopladas y creado módulos críticos de viáticos y seguridad centralizada con Active Directory / LDAP en servidores IIS.`,
  metrics: [
    {
      title: "Full Stack",
      text: "Laravel 12, React.js & Spring Boot",
      colorClass: "text-blue",
    },
    {
      title: "Bases de Datos",
      text: "SQL Server 2025 & Firebase",
      colorClass: "text-indigo",
    },
    {
      title: "Despliegue & Security",
      text: "IIS, LDAP & Active Directory",
      colorClass: "text-purple",
    },
    {
      title: "IA & Productividad",
      text: "Prompt Engineering & GitFlow",
      colorClass: "text-emerald",
    },
    {
      title: "IA & Productividad",
      text: "Prompt Engineering & GitFlow",
      colorClass: "text-emerald",
    },
    {
      title: "IA & sasadsadProductividad",
      text: "Prompt Engineering & GitFlow",
      colorClass: "text-emerald",
    },
    {
      title: "Despliegue & Security",
      text: "IIS, LDAP & Active Directory",
      colorClass: "text-purple",
    },
  ],
};

export const experiencesData = [
  {
    role: "Desarrollador de Software Full Stack Junior",
    company: "Corporación OB / El ORBE",
    period: "Febrero 2026 – Agosto 2026",
    achievements: [
      "Desarrollé e integré el Sistema de Automatización de Comunicaciones Corporativas usando Laravel 12, React, SQL Server 2025 y despliegue en producción en servidor IIS.",
      "Implementé autenticación centralizada mediante LDAP / Active Directory y automatización de procesos internos con tareas programadas (Cron/Schedules).",
      "Diseñé el Módulo de Viáticos y Gastos Corporativos (Sincronizados) en React con componentes modulares e interceptores de datos.",
      "Modernicé la Plataforma de Evaluaciones de Desempeño desacoplando la arquitectura hacia REST APIs y mejorando la gestión de workflows por fases.",
    ],
    tags: [
      "Laravel 12",
      "React",
      "SQL Server 2025",
      "IIS",
      "LDAP / Active Directory",
      "Axios",
      "REST APIs",
    ],
  },
  {
    role: "Desarrollador de Software Full Stack Junior",
    company: "Corporación OB / El ORBE",
    period: "Febrero 2026 – Agosto 2026",
    achievements: [
      "Desarrollé e integré el Sistema de Automatización de Comunicaciones Corporativas usando Laravel 12, React, SQL Server 2025 y despliegue en producción en servidor IIS.",
      "Implementé autenticación centralizada mediante LDAP / Active Directory y automatización de procesos internos con tareas programadas (Cron/Schedules).",
      "Diseñé el Módulo de Viáticos y Gastos Corporativos (Sincronizados) en React con componentes modulares e interceptores de datos.",
      "Modernicé la Plataforma de Evaluaciones de Desempeño desacoplando la arquitectura hacia REST APIs y mejorando la gestión de workflows por fases.",
    ],
    tags: [
      "Laravel 12",
      "React",
      "SQL Server 2025",
      "IIS",
      "LDAP / Active Directory",
      "Axios",
      "REST APIs",
    ],
  },
];

export const projectsData = [
  {
    title: "Sistema EL ORBE — Automatización de Comunicaciones",
    period: "2026",
    role: "Full Stack Developer",
    // Proyecto privado corporativo: sin repositorio público ni demo externo
    githubUrl: null,
    demoUrl: null,
    images: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    ],
    points: [
      "Desarrollo de REST API en Laravel 12 con Microsoft SQL Server 2025 y autenticación centralizada LDAP.",
    ],
    tech: ["Laravel 12", "React", "SQL Server 2025", "IIS", "LDAP"],
  },
  {
    title: "Replicant Apparel",
    period: "2025",
    role: "Full Stack Developer",
    // Proyecto personal: incluye repositorio y demo en vivo
    githubUrl: "https://github.com/FARNIKS/replicant-apparel",
    demoUrl: "https://replicant-apparel.vercel.app",
    images: [
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop",
    ],
    points: [
      "E-commerce desarrollado con React, Firebase y Pasarela de pagos Stripe.",
    ],
    tech: ["React", "Firebase", "Stripe"],
  },
];

export const skillCategories = [
  {
    title: "Backend & Bases de Datos",
    skills: [
      { name: "Laravel 12", level: "Avanzado" },
      { name: "SQL Server", level: "Avanzado" },
      { name: "PHP", level: "Avanzado" },
    ],
  },
  {
    title: "Frontend & UI",
    skills: [
      { name: "React", level: "Avanzado" },
      { name: "JavaScript / ES6+", level: "Avanzado" },
      { name: "CSS / Bootstrap", level: "Avanzado" },
    ],
  },
];

export const certificatesData = [
  {
    id: "1",
    badge: "Especialización",
    period: "2023",
    title: "Desarrollo Front-End con React",
    issuer: "Alura Latam",
    hours: "64h",
    issueDate: "15 Nov 2023",
    credentialId: "ONE-552410-2023",
    description:
      "Formación práctica en arquitectura de componentes React, manejo de estado y consumo de APIs REST.",
    pdf: "src/assets/certs/Miguel Angel Jimenez Fajardo - Frontend -.pdf", // Único archivo necesario para card y modal
  },
  {
    id: "2",
    badge: "Especialización",
    period: "2023",
    title: "Desarrollo Front-End con React",
    issuer: "Alura Latam",
    hours: "64h",
    issueDate: "15 Nov 2023",
    credentialId: "ONE-552410-2023",
    description:
      "Formación práctica en arquitectura de componentes React, manejo de estado y consumo de APIs REST.",
    pdf: "src/assets/certs/Miguel Angel Jimenez Fajardo - Frontend -.pdf", // Único archivo necesario para card y modal
  },
  {
    id: "3",
    badge: "Especialización",
    period: "2023",
    title: "Desarrollo Front-End con React",
    issuer: "Alura Latam",
    hours: "64h",
    issueDate: "15 Nov 2023",
    credentialId: "ONE-552410-2023",
    description:
      "Formación práctica en arquitectura de componentes React, manejo de estado y consumo de APIs REST.",
    pdf: "src/assets/certs/Miguel Angel Jimenez Fajardo - Frontend -.pdf", // Único archivo necesario para card y modal
  },
  {
    id: "4",
    badge: "Especialización",
    period: "2023",
    title: "Desarrollo Front-End con React",
    issuer: "Alura Latam",
    hours: "64h",
    issueDate: "15 Nov 2023",
    credentialId: "ONE-552410-2023",
    description:
      "Formación práctica en arquitectura de componentes React, manejo de estado y consumo de APIs REST.",
    pdf: "src/assets/certs/Miguel Angel Jimenez Fajardo - Frontend -.pdf", // Único archivo necesario para card y modal
  },
  {
    id: "5",
    badge: "Especialización",
    period: "2023",
    title: "Desarrollo Front-End con React",
    issuer: "Alura Latam",
    hours: "64h",
    issueDate: "15 Nov 2023",
    credentialId: "ONE-552410-2023",
    description:
      "Formación práctica en arquitectura de componentes React, manejo de estado y consumo de APIs REST.",
    pdf: "src/assets/certs/Miguel Angel Jimenez Fajardo - Frontend -.pdf", // Único archivo necesario para card y modal
  },
];
