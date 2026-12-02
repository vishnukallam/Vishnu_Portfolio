import type { MaterialShapeName } from '../utils/materialShapes';

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  duration: string;
  cgpa: string;
  shape: MaterialShapeName;
  hoverShape: MaterialShapeName;
  courseworkFocus: string[];
}

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech-cse',
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering',
    institution: 'Ramachandra College of Engineering',
    location: 'Eluru',
    duration: '2022 – 2026',
    cgpa: '7.7',
    shape: 'pentagon',
    hoverShape: 'sunny',
    courseworkFocus: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Python & Software Engineering',
      'Data Analytics & Machine Learning',
    ],
  },
];
