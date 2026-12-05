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
  /** Optional source URL (e.g., GitHub repository file link) */
  sourceUrl?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'model-data-power-bi',
    title: 'Model Data with Power BI',
    issuer: 'Microsoft',
    shape: 'cookie4',
    hoverShape: 'square',
    imagePath: undefined,
  },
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
    imagePath: undefined,
  },
  {
    id: 'tih-iot-chanakya-fellowship',
    title: 'TIH-IoT CHANAKYA Fellowship Program 2024',
    issuer: 'TIH Foundation for IoT & IoE, IIT Bombay',
    issuedDate: '17 August 2025',
    description:
      'Completed the project "Magno Charge: Intelligent Auto Disconnect Charger" (2 Dec 2024 – 1 Oct 2025) under mentorship as part of the DST NM-ICPS TIH-IoT CHANAKYA Fellowship Program (Doc. No. HRD/CHANAKYA/CFP/2024/1/155).',
    shape: 'cookie9',
    hoverShape: 'burst',
    imagePath:
      'https://raw.githubusercontent.com/vishnukallam/Vishnu_Portfolio/main/UserData/CFP20241155-certificate_page-0001.png',
    sourceUrl:
      'https://github.com/vishnukallam/Vishnu_Portfolio/blob/main/UserData/CFP20241155-certificate_page-0001.png',
  },
];
