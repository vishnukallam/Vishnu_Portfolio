import type { MaterialShapeName } from '../utils/materialShapes';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuedDate?: string;
  description?: string;
  shape: MaterialShapeName;
  hoverShape: MaterialShapeName;
  /**
   * Direct image URL or path under `public/certificates/<filename>`.
   * Leave undefined until uploaded so no fake image is shown.
   */
  imagePath?: string;
  /** Optional thumbnail object-fit override */
  imageFit?: 'cover' | 'contain';
  /** Optional source URL (e.g., GitHub repository file link) */
  sourceUrl?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'git-github-letsupgrade',
    title: 'Git & GitHub',
    issuer: 'LetsUpgrade',
    shape: 'gem',
    hoverShape: 'diamond',
    imagePath: undefined,
  },
  {
    id: 'essentials-data-analysis',
    title: 'Essentials in Data Analysis',
    issuer: 'Microsoft and LinkedIn',
    shape: 'clover4',
    hoverShape: 'cookie9',
    imagePath:
      'https://raw.githubusercontent.com/vishnukallam/Vishnu_Portfolio/main/UserData/microsoft_page-0001.png',
    sourceUrl:
      'https://github.com/vishnukallam/Vishnu_Portfolio/blob/main/UserData/microsoft_page-0001.png',
  },
  {
    id: 'advanced-python-pantech',
    title: 'Advanced Python Programming',
    issuer: 'Pantech e Learning Pvt. Ltd.',
    shape: 'softBurst',
    hoverShape: 'sunny',
    imagePath:
      'https://raw.githubusercontent.com/vishnukallam/Vishnu_Portfolio/main/UserData/python%20certificate%20(Pytech)_page-0001.png',
    sourceUrl:
      'https://github.com/vishnukallam/Vishnu_Portfolio/blob/main/UserData/python%20certificate%20(Pytech)_page-0001.png',
  },
  {
    id: 'intro-gen-ai-google-cloud',
    title: 'Introduction to Generative AI',
    issuer: 'Google Cloud',
    shape: 'flower',
    hoverShape: 'puffy',
    imagePath: '/certificates/google-cloud-gen-ai.jpg',
    imageFit: 'contain',
    sourceUrl:
      'https://github.com/vishnukallam/Vishnu_Portfolio/blob/main/public/certificates/google-cloud-gen-ai.jpg',
  },
  {
    id: 'tih-iot-chanakya-fellowship',
    title: 'TIH-IoT CHANAKYA Fellowship Program 2024',
    issuer: 'TIH Foundation for IoT & IoE, IIT Bombay',
    issuedDate: '17 August 2025',
    shape: 'cookie9',
    hoverShape: 'burst',
    imagePath:
      'https://raw.githubusercontent.com/vishnukallam/Vishnu_Portfolio/main/UserData/CFP20241155-certificate_page-0001.png',
    sourceUrl:
      'https://github.com/vishnukallam/Vishnu_Portfolio/blob/main/UserData/CFP20241155-certificate_page-0001.png',
  },
  {
    id: 'infosys-ict-data-analytics',
    title: 'Certificate Course on Data Analytics',
    issuer: 'Infosys Foundation & ICT Academy',
    issuedDate: '22 September 2025',
    shape: 'sunny',
    hoverShape: 'cookie12',
    imagePath:
      'https://raw.githubusercontent.com/vishnukallam/Vishnu_Portfolio/main/UserData/ICT%20Infosys%20power%20Bi_page-0001.jpg',
    sourceUrl:
      'https://github.com/vishnukallam/Vishnu_Portfolio/blob/main/UserData/ICT%20Infosys%20power%20Bi_page-0001.jpg',
  },
];
