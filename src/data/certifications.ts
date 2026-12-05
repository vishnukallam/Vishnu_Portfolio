import type { MaterialShapeName } from '../utils/materialShapes';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  shape: MaterialShapeName;
  hoverShape: MaterialShapeName;
  /**
   * Drop actual certificate image into `public/certificates/<filename>`
   * and provide its path here (e.g., '/certificates/power-bi.png').
   * Leave undefined until uploaded so no fake image is shown.
   */
  imagePath?: string;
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
    imagePath: 'https://github.com/vishnukallam/Vishnu_Portfolio/blob/main/UserData/microsoft_page-0001.jpg',
  },
  {
    id: 'advanced-python-pantech',
    title: 'Advanced Python Programming',
    issuer: 'Pantech e Learning Pvt. Ltd.',
    shape: 'softBurst',
    hoverShape: 'sunny',
    imagePath: undefined,
  },
  {
    id: 'intro-gen-ai-google-cloud',
    title: 'Introduction to Generative AI',
    issuer: 'Google Cloud',
    shape: 'flower',
    hoverShape: 'puffy',
    imagePath: undefined,
  },
];
