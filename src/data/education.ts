export interface EducationEntry {
  id: string;
  period: string;
  institution: string;
  location: string;
  qualification: string;
  metric: string;
  details: string[];
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  status: 'Completed' | 'Ongoing';
  note?: string;
}

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    id: 'christ-university',
    period: '2024 — 2028',
    institution: 'CHRIST University',
    location: 'Bengaluru, India',
    qualification: 'B.Tech in Computer Science and Engineering (AI & ML)',
    metric: 'CGPA: 3.6 / 4.0 (Average of 4 Semesters)',
    details: [
      'Core coursework: Data Structures & Algorithms, Design & Analysis of Algorithms, Database Management Systems, Operating Systems (Linux), Computer Networks, Cryptography & Network Security.',
      'Applied focus on statistical learning, computer vision, backend engineering, and LLM infrastructure.',
    ],
  },
  {
    id: 'narayana-junior-college',
    period: '2022 — 2024',
    institution: 'Narayana Junior College',
    location: 'Guntur, India',
    qualification: 'Intermediate (Mathematics, Physics, Chemistry — M.P.C)',
    metric: 'Score: 935 / 1000',
    details: [
      'Quantitative foundation in calculus, linear algebra, probability, and classical mechanics.',
    ],
  },
  {
    id: 'kkr-gowtham',
    period: '2021 — 2022',
    institution: 'Dr. K.K.R Gowtham School',
    location: 'Guntur, India',
    qualification: 'Secondary School Certificate (SSC Board)',
    metric: 'Marks: 554 / 600',
    details: ['Foundational secondary education in mathematics and sciences.'],
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'qualcomm-infosys',
    title: 'Qualcomm Academy AI Upskilling: Technical Foundations',
    issuer: 'Infosys Springboard',
    status: 'Ongoing',
    note: 'Foundational coursework on AI hardware, edge inference, and technical ML workflows.',
  },
  {
    id: 'ai-upskilling-udemy',
    title: 'AI Upskilling',
    issuer: 'Udemy',
    status: 'Completed',
  },
  {
    id: 'python-udemy',
    title: 'Python Programming',
    issuer: 'Udemy',
    status: 'Completed',
  },
];
