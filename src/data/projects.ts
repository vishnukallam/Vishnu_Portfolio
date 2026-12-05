import type { MaterialShapeName } from '../utils/materialShapes';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  illustrationType: 'data-quality' | 'konnect' | 'blinkit-bi' | 'online-compiler';
  accentShape: MaterialShapeName;
  hoverShape: MaterialShapeName;
  /** Verified GitHub repository URL; leave undefined until verified */
  githubUrl?: string;
  /** Verified Live Demo URL; leave undefined until deployed */
  liveUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'multilayer-data-quality',
    title: 'Multilayer Data Quality Framework',
    category: 'Data Engineering & Analytics',
    description:
      'Developed a Python-based system for data cleaning, validation, and quality scoring to improve dataset reliability.',
    technologies: ['Python', 'Data Cleaning', 'Data Validation', 'Quality Scoring'],
    illustrationType: 'data-quality',
    accentShape: 'cookie9',
    hoverShape: 'softBurst',
    githubUrl: undefined,
    liveUrl: undefined,
  },
  {
    id: 'konnect-social-discovery',
    title: 'Smart Social Discovery and Knowledge Sharing System – KONNECT',
    category: 'Real-Time Discovery Platform',
    description:
      'Developed KONNECT, a real-time social platform that connects nearby users based on shared interests to encourage meaningful interactions and knowledge sharing.',
    technologies: ['Real-Time Discovery', 'Location Matching', 'Social Networking', 'Knowledge Sharing'],
    illustrationType: 'konnect',
    accentShape: 'clover4',
    hoverShape: 'flower',
    githubUrl: 'https://github.com/vishnukallam/DemographicSocial_app',
    liveUrl: 'https://demographic-social-app-4.vercel.app/',
  },
  {
    id: 'blinkit-sales-dashboard',
    title: 'BlinkIT Sales Analysis Dashboard',
    category: 'Business Intelligence',
    description:
      'Developed an interactive Power BI dashboard to analyze sales performance, revenue trends, and product category insights for business decision-making.',
    technologies: ['Power BI', 'Data Visualization', 'Sales Analytics', 'KPI Reporting'],
    illustrationType: 'blinkit-bi',
    accentShape: 'sunny',
    hoverShape: 'cookie12',
    githubUrl: undefined,
    liveUrl: undefined,
  },
  {
    id: 'online-compiler-platform',
    title: 'Online Compiler Platform',
    category: 'Developer Tools',
    description:
      'Developed an interactive Online Compiler Platform for seamless code execution, integrating Java and Python modules along with data visualization for Python.',
    technologies: ['Python', 'Java', 'Code Execution', 'Data Visualization'],
    illustrationType: 'online-compiler',
    accentShape: 'gem',
    hoverShape: 'pixelCircle',
    githubUrl: 'https://github.com/vishnukallam/OnlineCompilerPlatform',
    liveUrl: 'https://onlinecompilerplatform.vercel.app/',
  },
];
