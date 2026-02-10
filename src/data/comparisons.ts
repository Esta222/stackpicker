import { tools, type Tool } from './tools';

export interface Comparison {
  slugA: string;
  slugB: string;
  monthlySearches: string;
  verdict: {
    en: string;
    es: string;
  };
  summary: {
    en: string;
    es: string;
  };
}

export const comparisons: Comparison[] = [
  {
    slugA: 'asana',
    slugB: 'monday',
    monthlySearches: '12K',
    verdict: {
      en: 'Monday.com edges ahead with its visual Work OS approach and built-in time tracking, while Asana wins on simplicity and has a stronger free plan. Choose Monday for visual workflows; choose Asana for streamlined task management.',
      es: 'Monday.com toma la delantera con su enfoque visual de Work OS y seguimiento de tiempo integrado, mientras que Asana gana en simplicidad y tiene un mejor plan gratuito. Elige Monday para flujos de trabajo visuales; elige Asana para gestion de tareas simplificada.',
    },
    summary: {
      en: 'Two of the most popular project management tools go head to head. Both offer robust features, but they take different approaches to organizing work.',
      es: 'Dos de las herramientas de gestion de proyectos mas populares se enfrentan. Ambas ofrecen funciones robustas, pero toman enfoques diferentes para organizar el trabajo.',
    },
  },
  {
    slugA: 'clickup',
    slugB: 'notion',
    monthlySearches: '9K',
    verdict: {
      en: 'ClickUp is the better choice for full-fledged project management with built-in time tracking and goals. Notion excels as a flexible knowledge base and documentation tool. For pure PM needs, go ClickUp; for docs-first teams, go Notion.',
      es: 'ClickUp es la mejor opcion para gestion de proyectos completa con seguimiento de tiempo y objetivos integrados. Notion sobresale como base de conocimiento flexible y herramienta de documentacion. Para necesidades puras de PM, elige ClickUp; para equipos centrados en documentos, elige Notion.',
    },
    summary: {
      en: 'The all-in-one productivity battle. ClickUp brings maximum PM features while Notion offers unmatched flexibility as a connected workspace.',
      es: 'La batalla de productividad todo-en-uno. ClickUp trae el maximo de funciones de PM mientras que Notion ofrece flexibilidad inigualable como espacio de trabajo conectado.',
    },
  },
  {
    slugA: 'trello',
    slugB: 'jira',
    monthlySearches: '8K',
    verdict: {
      en: 'Trello is perfect for teams wanting simple, visual Kanban boards. Jira is the industry standard for software development with powerful sprint management. Use Trello for simplicity; use Jira for agile development workflows.',
      es: 'Trello es perfecto para equipos que quieren tableros Kanban simples y visuales. Jira es el estandar de la industria para desarrollo de software con potente gestion de sprints. Usa Trello para simplicidad; usa Jira para flujos de trabajo de desarrollo agil.',
    },
    summary: {
      en: 'An Atlassian family showdown: the simple Kanban board vs the powerhouse issue tracker. Which one fits your team\'s workflow?',
      es: 'Un enfrentamiento de la familia Atlassian: el tablero Kanban simple contra el potente rastreador de incidencias. Cual se adapta al flujo de trabajo de tu equipo?',
    },
  },
  {
    slugA: 'monday',
    slugB: 'clickup',
    monthlySearches: '7K',
    verdict: {
      en: 'ClickUp wins on value with more features at lower price points and a superior free plan. Monday.com wins on user experience with its beautiful, intuitive interface. Budget-conscious teams should choose ClickUp; UX-focused teams should choose Monday.',
      es: 'ClickUp gana en valor con mas funciones a precios mas bajos y un plan gratuito superior. Monday.com gana en experiencia de usuario con su interfaz hermosa e intuitiva. Equipos con presupuesto ajustado deben elegir ClickUp; equipos enfocados en UX deben elegir Monday.',
    },
    summary: {
      en: 'Two heavyweight all-in-one platforms compete for your team. Both pack tons of features, but differ in pricing philosophy and user experience.',
      es: 'Dos plataformas todo-en-uno de peso pesado compiten por tu equipo. Ambas tienen toneladas de funciones, pero difieren en filosofia de precios y experiencia de usuario.',
    },
  },
  {
    slugA: 'notion',
    slugB: 'asana',
    monthlySearches: '5K',
    verdict: {
      en: 'Asana is the stronger pure project management tool with better task workflows and reporting. Notion is better for teams that need a combined wiki + lightweight PM solution. For dedicated PM, choose Asana; for flexible workspaces, choose Notion.',
      es: 'Asana es la herramienta de gestion de proyectos pura mas fuerte con mejores flujos de tareas y reportes. Notion es mejor para equipos que necesitan una wiki combinada con solucion PM ligera. Para PM dedicado, elige Asana; para espacios de trabajo flexibles, elige Notion.',
    },
    summary: {
      en: 'A structured PM tool vs a flexible workspace. Asana brings focus on task management while Notion offers an infinitely adaptable canvas.',
      es: 'Una herramienta PM estructurada contra un espacio de trabajo flexible. Asana se enfoca en gestion de tareas mientras que Notion ofrece un lienzo infinitamente adaptable.',
    },
  },
  {
    slugA: 'asana',
    slugB: 'clickup',
    monthlySearches: '4K',
    verdict: {
      en: 'ClickUp offers more features and better value, especially for smaller teams. Asana provides a more polished, focused experience that enterprise teams love. Feature hunters should pick ClickUp; those valuing polish should pick Asana.',
      es: 'ClickUp ofrece mas funciones y mejor valor, especialmente para equipos mas pequenos. Asana proporciona una experiencia mas pulida y enfocada que los equipos empresariales adoran. Los cazadores de funciones deben elegir ClickUp; los que valoran la calidad deben elegir Asana.',
    },
    summary: {
      en: 'The feature-rich newcomer takes on the established player. Both are excellent PM tools, but they cater to different priorities.',
      es: 'El recien llegado rico en funciones se enfrenta al jugador establecido. Ambos son excelentes herramientas PM, pero atienden diferentes prioridades.',
    },
  },
  {
    slugA: 'monday',
    slugB: 'asana',
    monthlySearches: '6K',
    verdict: {
      en: 'Monday.com is more visual and customizable, making it great for diverse teams. Asana is more streamlined for traditional project management. Pick Monday for visual Work OS needs; pick Asana for focused task management.',
      es: 'Monday.com es mas visual y personalizable, lo que lo hace ideal para equipos diversos. Asana es mas simplificado para gestion de proyectos tradicional. Elige Monday para necesidades visuales de Work OS; elige Asana para gestion de tareas enfocada.',
    },
    summary: {
      en: 'Two market leaders with different philosophies compete for your team. Monday bets on visual customization; Asana bets on structured workflows.',
      es: 'Dos lideres del mercado con diferentes filosofias compiten por tu equipo. Monday apuesta por la personalizacion visual; Asana apuesta por flujos de trabajo estructurados.',
    },
  },
  {
    slugA: 'clickup',
    slugB: 'jira',
    monthlySearches: '3K',
    verdict: {
      en: 'Jira remains the gold standard for software engineering teams with deep agile features. ClickUp is better for cross-functional teams wanting PM + docs + goals in one place. Dev-only teams should consider Jira; mixed teams should consider ClickUp.',
      es: 'Jira sigue siendo el estandar de oro para equipos de ingenieria de software con funciones agiles profundas. ClickUp es mejor para equipos multifuncionales que quieren PM + docs + objetivos en un solo lugar. Equipos solo de desarrollo deben considerar Jira; equipos mixtos deben considerar ClickUp.',
    },
    summary: {
      en: 'The agile veteran vs the all-in-one challenger. Both serve development teams, but take very different approaches.',
      es: 'El veterano agil contra el retador todo-en-uno. Ambos sirven a equipos de desarrollo, pero toman enfoques muy diferentes.',
    },
  },
  {
    slugA: 'notion',
    slugB: 'trello',
    monthlySearches: '3K',
    verdict: {
      en: 'Trello is simpler and faster for pure Kanban task management. Notion is vastly more flexible and can serve as your team\'s entire workspace. Choose Trello for simplicity; choose Notion for an all-in-one workspace.',
      es: 'Trello es mas simple y rapido para gestion de tareas Kanban pura. Notion es mucho mas flexible y puede servir como el espacio de trabajo completo de tu equipo. Elige Trello para simplicidad; elige Notion para un espacio de trabajo todo-en-uno.',
    },
    summary: {
      en: 'Simple cards vs flexible databases. Two very different tools for organizing work.',
      es: 'Tarjetas simples contra bases de datos flexibles. Dos herramientas muy diferentes para organizar el trabajo.',
    },
  },
  {
    slugA: 'jira',
    slugB: 'linear',
    monthlySearches: '2K',
    verdict: {
      en: 'Linear wins on speed, design, and developer experience. Jira wins on enterprise features, marketplace, and established ecosystem. Startups and modern dev teams should try Linear; established enterprises should stick with Jira.',
      es: 'Linear gana en velocidad, diseno y experiencia del desarrollador. Jira gana en funciones empresariales, marketplace y ecosistema establecido. Startups y equipos de desarrollo modernos deben probar Linear; empresas establecidas deben quedarse con Jira.',
    },
    summary: {
      en: 'Old guard vs new challenger in the issue tracking space. Jira\'s depth vs Linear\'s speed.',
      es: 'Vieja guardia contra nuevo retador en el espacio de seguimiento de incidencias. La profundidad de Jira contra la velocidad de Linear.',
    },
  },
];

export interface UseCase {
  slug: string;
  title: {
    en: string;
    es: string;
  };
  description: {
    en: string;
    es: string;
  };
  topToolSlugs: string[];
  criteria: {
    en: string[];
    es: string[];
  };
}

export const useCases: UseCase[] = [
  {
    slug: 'startups',
    title: { en: 'Startups', es: 'Startups' },
    description: {
      en: 'The best project management tools for startups in 2026. Affordable, scalable, and packed with features to help your team move fast.',
      es: 'Las mejores herramientas de gestion de proyectos para startups en 2026. Asequibles, escalables y llenas de funciones para ayudar a tu equipo a moverse rapido.',
    },
    topToolSlugs: ['clickup', 'notion', 'linear', 'asana', 'trello'],
    criteria: {
      en: ['Free or affordable plans', 'Quick setup', 'Scales with growth', 'All-in-one capabilities', 'Good integrations'],
      es: ['Planes gratuitos o asequibles', 'Configuracion rapida', 'Escala con el crecimiento', 'Capacidades todo-en-uno', 'Buenas integraciones'],
    },
  },
  {
    slug: 'remote-teams',
    title: { en: 'Remote Teams', es: 'Equipos Remotos' },
    description: {
      en: 'The best project management tools for remote and distributed teams. Stay connected, aligned, and productive from anywhere.',
      es: 'Las mejores herramientas de gestion de proyectos para equipos remotos y distribuidos. Mantente conectado, alineado y productivo desde cualquier lugar.',
    },
    topToolSlugs: ['monday', 'asana', 'clickup', 'basecamp', 'notion'],
    criteria: {
      en: ['Real-time collaboration', 'Async communication', 'Time zone support', 'Mobile app quality', 'Video/chat integration'],
      es: ['Colaboracion en tiempo real', 'Comunicacion asincrona', 'Soporte de zonas horarias', 'Calidad de app movil', 'Integracion de video/chat'],
    },
  },
  {
    slug: 'software-development',
    title: { en: 'Software Development', es: 'Desarrollo de Software' },
    description: {
      en: 'The best project management tools for software development teams. Agile workflows, sprint planning, and code integration.',
      es: 'Las mejores herramientas de gestion de proyectos para equipos de desarrollo de software. Flujos de trabajo agiles, planificacion de sprints e integracion de codigo.',
    },
    topToolSlugs: ['jira', 'linear', 'clickup', 'asana', 'notion'],
    criteria: {
      en: ['Sprint management', 'GitHub/GitLab integration', 'Bug tracking', 'Agile boards', 'Developer experience'],
      es: ['Gestion de sprints', 'Integracion GitHub/GitLab', 'Seguimiento de bugs', 'Tableros agiles', 'Experiencia del desarrollador'],
    },
  },
  {
    slug: 'small-business',
    title: { en: 'Small Business', es: 'Pequenas Empresas' },
    description: {
      en: 'The best project management tools for small businesses in 2026. Easy to use, affordable, and effective for teams of 5-50.',
      es: 'Las mejores herramientas de gestion de proyectos para pequenas empresas en 2026. Faciles de usar, asequibles y efectivas para equipos de 5 a 50 personas.',
    },
    topToolSlugs: ['monday', 'trello', 'asana', 'clickup', 'basecamp'],
    criteria: {
      en: ['Easy onboarding', 'Affordable pricing', 'No IT department needed', 'Client collaboration', 'Invoice/budget tracking'],
      es: ['Facil incorporacion', 'Precios asequibles', 'Sin necesidad de departamento IT', 'Colaboracion con clientes', 'Seguimiento de facturas/presupuesto'],
    },
  },
  {
    slug: 'enterprise',
    title: { en: 'Enterprise', es: 'Empresas Grandes' },
    description: {
      en: 'The best enterprise project management tools for large organizations. Security, compliance, advanced reporting, and scalability.',
      es: 'Las mejores herramientas de gestion de proyectos empresariales para grandes organizaciones. Seguridad, cumplimiento, reportes avanzados y escalabilidad.',
    },
    topToolSlugs: ['asana', 'monday', 'wrike', 'smartsheet', 'jira'],
    criteria: {
      en: ['SSO/SAML support', 'Advanced permissions', 'Audit logs', 'Portfolio management', 'Custom integrations'],
      es: ['Soporte SSO/SAML', 'Permisos avanzados', 'Registros de auditoria', 'Gestion de portafolios', 'Integraciones personalizadas'],
    },
  },
  {
    slug: 'freelancers',
    title: { en: 'Freelancers', es: 'Freelancers' },
    description: {
      en: 'The best project management tools for freelancers and solo professionals. Stay organized, track time, and manage clients.',
      es: 'Las mejores herramientas de gestion de proyectos para freelancers y profesionales independientes. Mantente organizado, rastrea tiempo y gestiona clientes.',
    },
    topToolSlugs: ['notion', 'trello', 'clickup', 'asana', 'monday'],
    criteria: {
      en: ['Free plan quality', 'Time tracking', 'Client portals', 'Invoice integration', 'Personal dashboard'],
      es: ['Calidad del plan gratuito', 'Seguimiento de tiempo', 'Portales de clientes', 'Integracion de facturas', 'Panel personal'],
    },
  },
];

export function getComparison(slugA: string, slugB: string): Comparison | undefined {
  return comparisons.find(
    (c) => (c.slugA === slugA && c.slugB === slugB) || (c.slugA === slugB && c.slugB === slugA)
  );
}

export function getAlternatives(toolSlug: string): Tool[] {
  return tools.filter((t) => t.slug !== toolSlug);
}

export function getUseCase(slug: string): UseCase | undefined {
  return useCases.find((u) => u.slug === slug);
}

export function getAllComparisonSlugs(): string[] {
  return comparisons.map((c) => `${c.slugA}-vs-${c.slugB}`);
}
