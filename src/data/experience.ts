import type { MaterialShapeName } from '../utils/materialShapes';

export interface WorkExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  clientContext: string;
  shape: MaterialShapeName;
  hoverShape: MaterialShapeName;
  highlights: string[];
  tags: string[];
}

export const WORK_EXPERIENCE: WorkExperienceItem[] = [
  {
    id: 'openxtro-chat-associate',
    role: 'Chat Process Associate',
    company: 'OpenXtro Virtual Services',
    duration: '3 Months',
    clientContext: 'CarNow Support',
    shape: 'pill',
    hoverShape: 'slanted',
    highlights: [
      'Handled customer queries through chat support for CarNow, providing accurate and timely solutions.',
      'Maintained professional communication while ensuring customer satisfaction and efficient issue resolution.',
    ],
    tags: ['Customer Support', 'Written Communication', 'Issue Resolution', 'CarNow'],
  },
];
