import type { MaterialShapeName } from '../utils/materialShapes';

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  shape: MaterialShapeName;
  hoverShape: MaterialShapeName;
  iconName: 'code' | 'barChart' | 'database' | 'wrench' | 'globe';
  accentRole: 'primary' | 'secondary';
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core scripting, automation & algorithmic problem-solving',
    shape: 'cookie4',
    hoverShape: 'clover4',
    iconName: 'code',
    accentRole: 'primary',
    items: ['Python'],
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis',
    subtitle: 'Transforming raw datasets into clean insights & dashboards',
    shape: 'softBurst',
    hoverShape: 'sunny',
    iconName: 'barChart',
    accentRole: 'secondary',
    items: [
      'Microsoft Excel',
      'Power BI',
      'Data Cleaning',
      'Data Visualization',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Structured querying & document-oriented data modeling',
    shape: 'gem',
    hoverShape: 'diamond',
    iconName: 'database',
    accentRole: 'primary',
    items: ['SQL', 'MongoDB'],
  },
  {
    id: 'dev-tools',
    title: 'Development Tools',
    subtitle: 'Version control, interactive notebooks & AI-assisted IDEs',
    shape: 'puffy',
    hoverShape: 'cookie9',
    iconName: 'wrench',
    accentRole: 'secondary',
    items: ['Git', 'GitHub', 'Jupyter Notebook', 'Antigravity', 'Cursor'],
  },
  {
    id: 'web-tech',
    title: 'Web Technologies',
    subtitle: 'Semantic document structure & responsive styling',
    shape: 'arch',
    hoverShape: 'pill',
    iconName: 'globe',
    accentRole: 'primary',
    items: ['HTML', 'CSS'],
  },
];
