import type { MaterialShapeName } from '../utils/materialShapes';

export interface InternshipItem {
  id: string;
  organization: string;
  partner?: string;
  role: string;
  duration: string;
  shape: MaterialShapeName;
  hoverShape: MaterialShapeName;
  iconType: 'iot' | 'ai';
  highlights: string[];
  technologies: string[];
}

export const INTERNSHIPS: InternshipItem[] = [
  {
    id: 'iit-bombay-tih-iot',
    organization: 'IIT Bombay TIH-IoT Foundation',
    role: 'IoT & Smart Systems Intern',
    duration: 'December 2024 – October 2025',
    shape: 'clover4',
    hoverShape: 'flower',
    iconType: 'iot',
    highlights: [
      'Developed a Bluetooth-enabled smart charger prototype for automated charging control.',
      'Theoretically targeted an 85% reduction in overcharging risk and a 12–24% improvement in battery lifespan.',
    ],
    technologies: ['Bluetooth IoT', 'Automated Control', 'Hardware Prototyping', 'Power Management'],
  },
  {
    id: 'edunet-ai-ml',
    organization: 'Edunet Foundation',
    partner: 'IBM SkillsBuild & APSSDC',
    role: 'AI & ML Intern',
    duration: 'May 2024 – June 2024',
    shape: 'cookie7',
    hoverShape: 'softBurst',
    iconType: 'ai',
    highlights: [
      'Worked on AI/ML workflows and data preprocessing techniques for analytical tasks.',
      'Performed data cleaning and model evaluation using Python libraries.',
    ],
    technologies: ['Python', 'Data Preprocessing', 'Data Cleaning', 'Model Evaluation', 'AI/ML Workflows'],
  },
];
