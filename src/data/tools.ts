export interface PricingTier {
  name: string;
  price: number | 'custom';
  period: 'month' | 'year';
  perUser: boolean;
  features: string[];
}

export interface Tool {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: {
    en: string;
    es: string;
  };
  logo: string;
  website: string;
  affiliateUrl: string;
  affiliateNetwork: string;
  commission: string;
  pricing: {
    hasFree: boolean;
    startingPrice: number;
    tiers: PricingTier[];
  };
  rating: number;
  pros: {
    en: string[];
    es: string[];
  };
  cons: {
    en: string[];
    es: string[];
  };
  features: {
    taskManagement: boolean;
    timeline: boolean;
    kanban: boolean;
    calendar: boolean;
    docs: boolean;
    whiteboard: boolean;
    timeTracking: boolean;
    reporting: boolean;
    automation: boolean;
    integrations: number;
    api: boolean;
    mobile: boolean;
    collaboration: boolean;
    customFields: boolean;
    goals: boolean;
    sprints: boolean;
  };
  bestFor: {
    en: string;
    es: string;
  };
  companySize: ('freelancer' | 'small' | 'medium' | 'enterprise')[];
  categories: string[];
  yearFounded: number;
  headquarters: string;
  lastUpdated: string;
}

export const tools: Tool[] = [
  {
    id: 'asana',
    name: 'Asana',
    slug: 'asana',
    tagline: 'Work management platform for teams',
    description: {
      en: 'Asana is a web and mobile work management platform designed to help teams organize, track, and manage their work and projects.',
      es: 'Asana es una plataforma de gestion de trabajo web y movil disenada para ayudar a los equipos a organizar, rastrear y gestionar su trabajo y proyectos.',
    },
    logo: '/images/logos/asana.svg',
    website: 'https://asana.com',
    affiliateUrl: '', // TODO: Apply at https://app.impact.com → Search "Asana"
    affiliateNetwork: 'impact',
    commission: '10-20% first annual sale',
    pricing: {
      hasFree: true,
      startingPrice: 10.99,
      tiers: [
        { name: 'Personal', price: 0, period: 'month', perUser: false, features: ['Up to 10 users', 'List view', 'Board view', 'Calendar view'] },
        { name: 'Starter', price: 10.99, period: 'month', perUser: true, features: ['Timeline', 'Dashboards', 'Forms', 'Rules'] },
        { name: 'Advanced', price: 24.99, period: 'month', perUser: true, features: ['Portfolios', 'Goals', 'Custom rules', 'Approvals'] },
        { name: 'Enterprise', price: 'custom', period: 'month', perUser: true, features: ['SAML', 'Data export', 'Custom branding'] },
      ],
    },
    rating: 4.3,
    pros: {
      en: ['Intuitive interface', 'Strong automation features', 'Excellent integrations', 'Good free tier', 'Multiple project views'],
      es: ['Interfaz intuitiva', 'Fuertes funciones de automatizacion', 'Excelentes integraciones', 'Buen plan gratuito', 'Multiples vistas de proyecto'],
    },
    cons: {
      en: ['Expensive at scale', 'No built-in time tracking', 'Limited customization on free plan', 'Can be overwhelming for simple projects'],
      es: ['Costoso a escala', 'Sin seguimiento de tiempo integrado', 'Personalizacion limitada en plan gratuito', 'Puede ser abrumador para proyectos simples'],
    },
    features: {
      taskManagement: true,
      timeline: true,
      kanban: true,
      calendar: true,
      docs: false,
      whiteboard: false,
      timeTracking: false,
      reporting: true,
      automation: true,
      integrations: 200,
      api: true,
      mobile: true,
      collaboration: true,
      customFields: true,
      goals: true,
      sprints: false,
    },
    bestFor: {
      en: 'Marketing teams and cross-functional projects',
      es: 'Equipos de marketing y proyectos multifuncionales',
    },
    companySize: ['small', 'medium', 'enterprise'],
    categories: ['project-management', 'work-management'],
    yearFounded: 2008,
    headquarters: 'San Francisco, CA',
    lastUpdated: '2026-02-10',
  },
  {
    id: 'monday',
    name: 'Monday.com',
    slug: 'monday',
    tagline: 'Work OS for teams of all sizes',
    description: {
      en: 'Monday.com is a cloud-based Work OS that lets teams create workflow apps to run processes, projects, and everyday work.',
      es: 'Monday.com es un sistema operativo de trabajo basado en la nube que permite a los equipos crear aplicaciones de flujo de trabajo.',
    },
    logo: '/images/logos/monday.svg',
    website: 'https://monday.com',
    affiliateUrl: '', // TODO: Apply at https://monday.com/partnership/affiliate
    affiliateNetwork: 'partnerstack',
    commission: 'Up to 100% first year (tiered)',
    pricing: {
      hasFree: true,
      startingPrice: 9,
      tiers: [
        { name: 'Free', price: 0, period: 'month', perUser: false, features: ['Up to 2 users', '3 boards', 'Unlimited docs'] },
        { name: 'Basic', price: 9, period: 'month', perUser: true, features: ['Unlimited items', '5GB storage', 'Prioritized support'] },
        { name: 'Standard', price: 12, period: 'month', perUser: true, features: ['Timeline', 'Gantt', 'Calendar', 'Automations'] },
        { name: 'Pro', price: 19, period: 'month', perUser: true, features: ['Private boards', 'Chart view', 'Time tracking', 'Formula'] },
        { name: 'Enterprise', price: 'custom', period: 'month', perUser: true, features: ['Advanced security', 'Audit log', 'HIPAA'] },
      ],
    },
    rating: 4.4,
    pros: {
      en: ['Highly visual and colorful interface', 'Very flexible and customizable', 'Strong automation engine', 'Great templates marketplace', 'Good CRM integration'],
      es: ['Interfaz altamente visual y colorida', 'Muy flexible y personalizable', 'Potente motor de automatizacion', 'Gran mercado de plantillas', 'Buena integracion CRM'],
    },
    cons: {
      en: ['Pricing adds up quickly', 'Free plan very limited', 'Can be slow with large datasets', 'Steep learning curve for advanced features'],
      es: ['Los precios se acumulan rapidamente', 'Plan gratuito muy limitado', 'Puede ser lento con grandes conjuntos de datos', 'Curva de aprendizaje pronunciada'],
    },
    features: {
      taskManagement: true,
      timeline: true,
      kanban: true,
      calendar: true,
      docs: true,
      whiteboard: true,
      timeTracking: true,
      reporting: true,
      automation: true,
      integrations: 200,
      api: true,
      mobile: true,
      collaboration: true,
      customFields: true,
      goals: false,
      sprints: true,
    },
    bestFor: {
      en: 'Teams wanting a highly visual and customizable work OS',
      es: 'Equipos que quieren un sistema operativo de trabajo visual y personalizable',
    },
    companySize: ['small', 'medium', 'enterprise'],
    categories: ['project-management', 'work-os', 'crm'],
    yearFounded: 2012,
    headquarters: 'Tel Aviv, Israel',
    lastUpdated: '2026-02-10',
  },
  {
    id: 'clickup',
    name: 'ClickUp',
    slug: 'clickup',
    tagline: 'One app to replace them all',
    description: {
      en: 'ClickUp is an all-in-one productivity platform that combines project management, docs, goals, and chat in a single application.',
      es: 'ClickUp es una plataforma de productividad todo-en-uno que combina gestion de proyectos, documentos, objetivos y chat en una sola aplicacion.',
    },
    logo: '/images/logos/clickup.svg',
    website: 'https://clickup.com',
    affiliateUrl: '', // TODO: Apply at https://clickup.com/partners/affiliates
    affiliateNetwork: 'partnerstack',
    commission: '$25/signup + 20% first year',
    pricing: {
      hasFree: true,
      startingPrice: 7,
      tiers: [
        { name: 'Free Forever', price: 0, period: 'month', perUser: false, features: ['Unlimited tasks', '100MB storage', 'Docs', 'Whiteboards'] },
        { name: 'Unlimited', price: 7, period: 'month', perUser: true, features: ['Unlimited storage', 'Integrations', 'Dashboards', 'Gantt'] },
        { name: 'Business', price: 12, period: 'month', perUser: true, features: ['Timelines', 'Mind maps', 'Custom exporting', 'Advanced automation'] },
        { name: 'Enterprise', price: 'custom', period: 'month', perUser: true, features: ['White labeling', 'Advanced permissions', 'SSO', 'API'] },
      ],
    },
    rating: 4.2,
    pros: {
      en: ['Most features for the price', 'Generous free plan', 'All-in-one platform', 'Highly customizable views', 'Built-in docs and whiteboards'],
      es: ['Mas funciones por el precio', 'Plan gratuito generoso', 'Plataforma todo-en-uno', 'Vistas altamente personalizables', 'Documentos y pizarras integrados'],
    },
    cons: {
      en: ['Can feel overwhelming', 'Performance issues with large workspaces', 'Frequent UI changes', 'Mobile app less polished'],
      es: ['Puede sentirse abrumador', 'Problemas de rendimiento con grandes espacios', 'Cambios frecuentes en la interfaz', 'App movil menos pulida'],
    },
    features: {
      taskManagement: true,
      timeline: true,
      kanban: true,
      calendar: true,
      docs: true,
      whiteboard: true,
      timeTracking: true,
      reporting: true,
      automation: true,
      integrations: 1000,
      api: true,
      mobile: true,
      collaboration: true,
      customFields: true,
      goals: true,
      sprints: true,
    },
    bestFor: {
      en: 'Teams wanting maximum features at lowest cost',
      es: 'Equipos que quieren maximas funciones al menor costo',
    },
    companySize: ['freelancer', 'small', 'medium', 'enterprise'],
    categories: ['project-management', 'productivity', 'collaboration'],
    yearFounded: 2017,
    headquarters: 'San Diego, CA',
    lastUpdated: '2026-02-10',
  },
  {
    id: 'notion',
    name: 'Notion',
    slug: 'notion',
    tagline: 'Connected workspace for docs and projects',
    description: {
      en: 'Notion is an all-in-one workspace that blends notes, docs, project management, and wikis into a single flexible tool.',
      es: 'Notion es un espacio de trabajo todo-en-uno que combina notas, documentos, gestion de proyectos y wikis en una sola herramienta flexible.',
    },
    logo: '/images/logos/notion.svg',
    website: 'https://notion.so',
    affiliateUrl: '', // TODO: Apply at https://www.notion.so/affiliates
    affiliateNetwork: 'partnerstack',
    commission: '50% first year',
    pricing: {
      hasFree: true,
      startingPrice: 8,
      tiers: [
        { name: 'Free', price: 0, period: 'month', perUser: false, features: ['Unlimited pages', '7-day page history', '10 guests'] },
        { name: 'Plus', price: 8, period: 'month', perUser: true, features: ['Unlimited file uploads', '30-day history', 'Unlimited guests'] },
        { name: 'Business', price: 15, period: 'month', perUser: true, features: ['SAML SSO', '90-day history', 'Advanced permissions'] },
        { name: 'Enterprise', price: 'custom', period: 'month', perUser: true, features: ['Audit log', 'SCIM', 'Advanced security'] },
      ],
    },
    rating: 4.5,
    pros: {
      en: ['Extremely flexible', 'Beautiful design', 'Great for documentation', 'Strong template gallery', 'AI features built-in'],
      es: ['Extremadamente flexible', 'Diseno hermoso', 'Excelente para documentacion', 'Gran galeria de plantillas', 'Funciones de IA integradas'],
    },
    cons: {
      en: ['Not ideal for complex project management', 'Can be slow', 'Offline mode limited', 'Learning curve for databases'],
      es: ['No ideal para gestion de proyectos complejos', 'Puede ser lento', 'Modo offline limitado', 'Curva de aprendizaje para bases de datos'],
    },
    features: {
      taskManagement: true,
      timeline: true,
      kanban: true,
      calendar: true,
      docs: true,
      whiteboard: false,
      timeTracking: false,
      reporting: false,
      automation: true,
      integrations: 100,
      api: true,
      mobile: true,
      collaboration: true,
      customFields: true,
      goals: false,
      sprints: true,
    },
    bestFor: {
      en: 'Teams wanting a flexible, docs-first workspace',
      es: 'Equipos que quieren un espacio de trabajo flexible centrado en documentos',
    },
    companySize: ['freelancer', 'small', 'medium'],
    categories: ['knowledge-management', 'project-management', 'docs'],
    yearFounded: 2013,
    headquarters: 'San Francisco, CA',
    lastUpdated: '2026-02-10',
  },
  {
    id: 'trello',
    name: 'Trello',
    slug: 'trello',
    tagline: 'Visual tool for organizing work',
    description: {
      en: 'Trello is a visual collaboration tool that uses boards, lists, and cards to organize projects and tasks.',
      es: 'Trello es una herramienta de colaboracion visual que usa tableros, listas y tarjetas para organizar proyectos y tareas.',
    },
    logo: '/images/logos/trello.svg',
    website: 'https://trello.com',
    affiliateUrl: '',
    affiliateNetwork: 'none',
    commission: 'No affiliate program',
    pricing: {
      hasFree: true,
      startingPrice: 5,
      tiers: [
        { name: 'Free', price: 0, period: 'month', perUser: false, features: ['Unlimited cards', '10 boards', 'Unlimited Power-Ups'] },
        { name: 'Standard', price: 5, period: 'month', perUser: true, features: ['Unlimited boards', 'Advanced checklists', 'Custom fields'] },
        { name: 'Premium', price: 10, period: 'month', perUser: true, features: ['Views', 'Timeline', 'Dashboard', 'Calendar'] },
        { name: 'Enterprise', price: 17.5, period: 'month', perUser: true, features: ['Unlimited workspaces', 'Organization-wide permissions'] },
      ],
    },
    rating: 4.4,
    pros: {
      en: ['Dead simple to use', 'Great free plan', 'Perfect for Kanban', 'Strong Power-Up ecosystem', 'Fast and lightweight'],
      es: ['Extremadamente facil de usar', 'Gran plan gratuito', 'Perfecto para Kanban', 'Fuerte ecosistema de Power-Ups', 'Rapido y ligero'],
    },
    cons: {
      en: ['Limited for complex projects', 'No native Gantt chart', 'Reporting is basic', 'Not ideal for large teams'],
      es: ['Limitado para proyectos complejos', 'Sin diagrama de Gantt nativo', 'Reportes basicos', 'No ideal para equipos grandes'],
    },
    features: {
      taskManagement: true,
      timeline: true,
      kanban: true,
      calendar: true,
      docs: false,
      whiteboard: false,
      timeTracking: false,
      reporting: false,
      automation: true,
      integrations: 200,
      api: true,
      mobile: true,
      collaboration: true,
      customFields: true,
      goals: false,
      sprints: false,
    },
    bestFor: {
      en: 'Small teams wanting simple, visual task management',
      es: 'Equipos pequenos que quieren gestion de tareas visual y simple',
    },
    companySize: ['freelancer', 'small'],
    categories: ['project-management', 'kanban'],
    yearFounded: 2011,
    headquarters: 'New York, NY (Atlassian)',
    lastUpdated: '2026-02-10',
  },
  {
    id: 'jira',
    name: 'Jira',
    slug: 'jira',
    tagline: 'Issue & project tracking for dev teams',
    description: {
      en: 'Jira is a project management tool designed for agile software development teams to plan, track, and release software.',
      es: 'Jira es una herramienta de gestion de proyectos disenada para equipos de desarrollo de software agil.',
    },
    logo: '/images/logos/jira.svg',
    website: 'https://atlassian.com/software/jira',
    affiliateUrl: '', // TODO: Apply at https://www.flexoffers.com → Search "Atlassian"
    affiliateNetwork: 'flexoffers',
    commission: '$5-$30 per signup',
    pricing: {
      hasFree: true,
      startingPrice: 7.75,
      tiers: [
        { name: 'Free', price: 0, period: 'month', perUser: false, features: ['Up to 10 users', 'Scrum & Kanban boards', '2GB storage'] },
        { name: 'Standard', price: 7.75, period: 'month', perUser: true, features: ['Up to 35,000 users', '250GB storage', 'Audit logs'] },
        { name: 'Premium', price: 15.25, period: 'month', perUser: true, features: ['Advanced roadmaps', 'Sandbox', 'IP allowlisting'] },
        { name: 'Enterprise', price: 'custom', period: 'month', perUser: true, features: ['Unlimited sites', 'Atlassian Intelligence', 'SCIM'] },
      ],
    },
    rating: 4.1,
    pros: {
      en: ['Industry standard for software teams', 'Powerful agile features', 'Deep customization', 'Strong marketplace', 'Excellent reporting'],
      es: ['Estandar de la industria para equipos de software', 'Potentes funciones agiles', 'Profunda personalizacion', 'Fuerte mercado', 'Excelentes reportes'],
    },
    cons: {
      en: ['Steep learning curve', 'Overkill for non-dev teams', 'UI can feel dated', 'Complex administration'],
      es: ['Curva de aprendizaje pronunciada', 'Excesivo para equipos no tech', 'La interfaz puede sentirse anticuada', 'Administracion compleja'],
    },
    features: {
      taskManagement: true,
      timeline: true,
      kanban: true,
      calendar: false,
      docs: false,
      whiteboard: false,
      timeTracking: true,
      reporting: true,
      automation: true,
      integrations: 3000,
      api: true,
      mobile: true,
      collaboration: true,
      customFields: true,
      goals: false,
      sprints: true,
    },
    bestFor: {
      en: 'Software development and engineering teams',
      es: 'Equipos de desarrollo de software e ingenieria',
    },
    companySize: ['small', 'medium', 'enterprise'],
    categories: ['project-management', 'agile', 'software-development'],
    yearFounded: 2002,
    headquarters: 'Sydney, Australia (Atlassian)',
    lastUpdated: '2026-02-10',
  },
  {
    id: 'basecamp',
    name: 'Basecamp',
    slug: 'basecamp',
    tagline: 'All-in-one project management & team communication',
    description: {
      en: 'Basecamp is a real-time communication and project management tool that provides a simple, organized way for teams to collaborate.',
      es: 'Basecamp es una herramienta de comunicacion y gestion de proyectos que proporciona una forma simple y organizada para que los equipos colaboren.',
    },
    logo: '/images/logos/basecamp.svg',
    website: 'https://basecamp.com',
    affiliateUrl: '',
    affiliateNetwork: 'none',
    commission: 'No affiliate program',
    pricing: {
      hasFree: false,
      startingPrice: 15,
      tiers: [
        { name: 'Personal', price: 15, period: 'month', perUser: true, features: ['All features', 'Per user pricing'] },
        { name: 'Business', price: 299, period: 'month', perUser: false, features: ['Unlimited users', 'All features', 'Priority support'] },
      ],
    },
    rating: 4.0,
    pros: {
      en: ['Simple and opinionated', 'Flat pricing for teams', 'Built-in chat (Campfire)', 'No per-user pricing (Business)', 'Great for remote teams'],
      es: ['Simple y con opiniones claras', 'Precio fijo para equipos', 'Chat integrado (Campfire)', 'Sin precio por usuario (Business)', 'Excelente para equipos remotos'],
    },
    cons: {
      en: ['No Gantt charts', 'Limited customization', 'No time tracking', 'Basic reporting', 'No kanban boards'],
      es: ['Sin diagramas de Gantt', 'Personalizacion limitada', 'Sin seguimiento de tiempo', 'Reportes basicos', 'Sin tableros kanban'],
    },
    features: {
      taskManagement: true,
      timeline: false,
      kanban: false,
      calendar: true,
      docs: true,
      whiteboard: false,
      timeTracking: false,
      reporting: false,
      automation: false,
      integrations: 50,
      api: true,
      mobile: true,
      collaboration: true,
      customFields: false,
      goals: false,
      sprints: false,
    },
    bestFor: {
      en: 'Small to medium teams wanting simplicity',
      es: 'Equipos pequenos a medianos que quieren simplicidad',
    },
    companySize: ['small', 'medium'],
    categories: ['project-management', 'collaboration'],
    yearFounded: 2004,
    headquarters: 'Chicago, IL',
    lastUpdated: '2026-02-10',
  },
  {
    id: 'wrike',
    name: 'Wrike',
    slug: 'wrike',
    tagline: 'Versatile work management platform',
    description: {
      en: 'Wrike is a versatile work management platform for enterprise teams, offering project planning, collaboration, and real-time reporting.',
      es: 'Wrike es una plataforma versatil de gestion de trabajo para equipos empresariales.',
    },
    logo: '/images/logos/wrike.svg',
    website: 'https://wrike.com',
    affiliateUrl: '', // TODO: Apply at https://www.wrike.com/partners/affiliates/
    affiliateNetwork: 'partnerstack',
    commission: '$100-$300 per sale',
    pricing: {
      hasFree: true,
      startingPrice: 9.8,
      tiers: [
        { name: 'Free', price: 0, period: 'month', perUser: false, features: ['Board view', 'Task management', 'File sharing'] },
        { name: 'Team', price: 9.8, period: 'month', perUser: true, features: ['Gantt charts', 'Custom workflows', '2GB storage'] },
        { name: 'Business', price: 24.8, period: 'month', perUser: true, features: ['Custom fields', 'Report builder', 'Automations'] },
        { name: 'Enterprise', price: 'custom', period: 'month', perUser: true, features: ['SSO', 'Custom access roles', 'Tableau integration'] },
      ],
    },
    rating: 4.0,
    pros: {
      en: ['Strong for enterprise', 'Good reporting', 'Proofing features', 'Cross-tagging'],
      es: ['Fuerte para empresas', 'Buenos reportes', 'Funciones de revision', 'Etiquetado cruzado'],
    },
    cons: {
      en: ['Complex interface', 'Expensive', 'Slow performance', 'Steep learning curve'],
      es: ['Interfaz compleja', 'Costoso', 'Rendimiento lento', 'Curva de aprendizaje pronunciada'],
    },
    features: {
      taskManagement: true,
      timeline: true,
      kanban: true,
      calendar: true,
      docs: false,
      whiteboard: false,
      timeTracking: true,
      reporting: true,
      automation: true,
      integrations: 400,
      api: true,
      mobile: true,
      collaboration: true,
      customFields: true,
      goals: true,
      sprints: true,
    },
    bestFor: {
      en: 'Enterprise and creative teams needing robust reporting',
      es: 'Equipos empresariales y creativos que necesitan reportes robustos',
    },
    companySize: ['medium', 'enterprise'],
    categories: ['project-management', 'work-management'],
    yearFounded: 2006,
    headquarters: 'San Jose, CA',
    lastUpdated: '2026-02-10',
  },
  {
    id: 'smartsheet',
    name: 'Smartsheet',
    slug: 'smartsheet',
    tagline: 'Spreadsheet-like project management',
    description: {
      en: 'Smartsheet is a platform for work execution that combines spreadsheet-like interface with project management capabilities.',
      es: 'Smartsheet es una plataforma de ejecucion de trabajo que combina una interfaz similar a hojas de calculo con capacidades de gestion de proyectos.',
    },
    logo: '/images/logos/smartsheet.svg',
    website: 'https://smartsheet.com',
    affiliateUrl: '',
    affiliateNetwork: 'none',
    commission: 'No affiliate program',
    pricing: {
      hasFree: true,
      startingPrice: 9,
      tiers: [
        { name: 'Free', price: 0, period: 'month', perUser: false, features: ['1 user', '2 sheets', '500MB storage'] },
        { name: 'Pro', price: 9, period: 'month', perUser: true, features: ['Unlimited sheets', 'Gantt view', 'Forms'] },
        { name: 'Business', price: 19, period: 'month', perUser: true, features: ['Unlimited automations', 'Custom branding', 'Activity log'] },
        { name: 'Enterprise', price: 'custom', period: 'month', perUser: true, features: ['WorkApps', 'Connectors', 'Admin controls'] },
      ],
    },
    rating: 4.2,
    pros: {
      en: ['Familiar spreadsheet interface', 'Strong for PMOs', 'Good automation', 'WorkApps feature'],
      es: ['Interfaz familiar de hoja de calculo', 'Fuerte para PMOs', 'Buena automatizacion', 'Funcion WorkApps'],
    },
    cons: {
      en: ['Dated UI design', 'Limited collaboration', 'No built-in chat', 'Pricing per sheet can add up'],
      es: ['Diseno de interfaz anticuado', 'Colaboracion limitada', 'Sin chat integrado', 'El precio por hoja puede acumularse'],
    },
    features: {
      taskManagement: true,
      timeline: true,
      kanban: true,
      calendar: true,
      docs: false,
      whiteboard: false,
      timeTracking: false,
      reporting: true,
      automation: true,
      integrations: 100,
      api: true,
      mobile: true,
      collaboration: true,
      customFields: true,
      goals: false,
      sprints: false,
    },
    bestFor: {
      en: 'PMOs and teams comfortable with spreadsheets',
      es: 'PMOs y equipos comodos con hojas de calculo',
    },
    companySize: ['medium', 'enterprise'],
    categories: ['project-management', 'work-management'],
    yearFounded: 2005,
    headquarters: 'Bellevue, WA',
    lastUpdated: '2026-02-10',
  },
  {
    id: 'linear',
    name: 'Linear',
    slug: 'linear',
    tagline: 'Streamlined issue tracking for software teams',
    description: {
      en: 'Linear is a modern issue tracking and project management tool built for high-performance software teams.',
      es: 'Linear es una herramienta moderna de seguimiento de incidencias y gestion de proyectos construida para equipos de software de alto rendimiento.',
    },
    logo: '/images/logos/linear.svg',
    website: 'https://linear.app',
    affiliateUrl: '',
    affiliateNetwork: 'none',
    commission: 'No affiliate program',
    pricing: {
      hasFree: true,
      startingPrice: 8,
      tiers: [
        { name: 'Free', price: 0, period: 'month', perUser: false, features: ['Up to 250 issues', 'All features', 'Unlimited users'] },
        { name: 'Standard', price: 8, period: 'month', perUser: true, features: ['Unlimited issues', 'Admin roles', 'Priority support'] },
        { name: 'Plus', price: 14, period: 'month', perUser: true, features: ['SSO/SAML', 'Audit log', 'SLA', 'Advanced analytics'] },
        { name: 'Enterprise', price: 'custom', period: 'month', perUser: true, features: ['Custom SLA', 'Dedicated support'] },
      ],
    },
    rating: 4.7,
    pros: {
      en: ['Blazing fast UI', 'Beautiful design', 'Keyboard-first workflow', 'Great for dev teams', 'Excellent GitHub integration'],
      es: ['Interfaz ultrarapida', 'Diseno hermoso', 'Flujo de trabajo centrado en teclado', 'Excelente para equipos de desarrollo', 'Excelente integracion con GitHub'],
    },
    cons: {
      en: ['Not ideal for non-dev teams', 'Limited customization', 'No time tracking', 'Young product (fewer integrations)'],
      es: ['No ideal para equipos no tech', 'Personalizacion limitada', 'Sin seguimiento de tiempo', 'Producto joven (menos integraciones)'],
    },
    features: {
      taskManagement: true,
      timeline: true,
      kanban: true,
      calendar: false,
      docs: true,
      whiteboard: false,
      timeTracking: false,
      reporting: true,
      automation: true,
      integrations: 50,
      api: true,
      mobile: true,
      collaboration: true,
      customFields: true,
      goals: false,
      sprints: true,
    },
    bestFor: {
      en: 'Modern software engineering teams wanting speed',
      es: 'Equipos modernos de ingenieria de software que quieren velocidad',
    },
    companySize: ['small', 'medium'],
    categories: ['issue-tracking', 'software-development', 'project-management'],
    yearFounded: 2019,
    headquarters: 'San Francisco, CA',
    lastUpdated: '2026-02-10',
  },
];

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getToolById(id: string): Tool | undefined {
  return tools.find((t) => t.id === id);
}

export function compareFeatures(toolA: Tool, toolB: Tool) {
  const features = Object.keys(toolA.features) as (keyof Tool['features'])[];
  return features.map((feature) => ({
    feature,
    [toolA.id]: toolA.features[feature],
    [toolB.id]: toolB.features[feature],
  }));
}
