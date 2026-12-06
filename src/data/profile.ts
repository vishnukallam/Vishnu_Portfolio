export interface ProfileData {
  fullName: string;
  shortName: string;
  initials: string;
  designation: string;
  intro: string;
  about: string;
  graduationYear: string;
  location: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  linkedin: string;
  github: string;
  /**
   * Direct raw URL or local path under `public/resume/` for the resume PDF.
   */
  resumePath: string;
  /** Optional GitHub source link for the resume PDF */
  resumeSourceUrl?: string;
  resumeFileName: string;
  /**
   * Optional path to an uploaded headshot (e.g. '/images/profile.jpg').
   * Leave undefined to render the expressive Material 3 monogram portrait placeholder.
   */
  profileImage?: string;
}

export const PROFILE: ProfileData = {
  fullName: 'KALLAM VISHNUVARDHAN REDDY',
  shortName: 'Vishnu',
  initials: 'KVR',
  designation: 'Aspiring Data Analyst | Python Developer | Computer Science Graduate',
  intro:
    'Passionate about data analytics, technology, and software development. Interested in transforming raw data into meaningful insights and building practical solutions through programming and analytical thinking.',
  about:
    'Aspiring Data Analyst with a strong foundation in Python, SQL, Excel, and data visualization. Skilled in data cleaning, dashboard creation, and analytical problem-solving, with hands-on experience through internships and academic projects. Passionate about transforming raw data into meaningful insights to support business decisions.',
  graduationYear: '2026',
  location: 'Andhra Pradesh, India',
  phone: '+91 9573411212',
  phoneHref: 'tel:+919573411212',
  email: 'kallamvishnuvardhan@gmail.com',
  emailHref: 'mailto:kallamvishnuvardhan@gmail.com',
  linkedin: 'https://linkedin.com/in/vishnukallam',
  github: 'https://github.com/vishnukallam',
  resumePath:
    'https://raw.githubusercontent.com/vishnukallam/Vishnu_Portfolio/main/UserData/Vishnu_resume.pdf',
  resumeSourceUrl:
    'https://github.com/vishnukallam/Vishnu_Portfolio/blob/main/UserData/Vishnu_resume.pdf',
  resumeFileName: 'Vishnu_resume.pdf',
  profileImage:
    'https://raw.githubusercontent.com/vishnukallam/Vishnu_Portfolio/main/UserData/profille.png',
};
