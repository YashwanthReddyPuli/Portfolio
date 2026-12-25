export interface ProfileConfig {
  shortName: string;
  fullName: string;
  degree: string;
  university: string;
  location: string;
  headline: [string, string];
  subheadline: string;
  supportingIntro: string;
  aboutParagraphs: string[];
  email: string;
  phone: string;
  // Update these URLs with your exact public handles
  githubUrl: string;
  linkedinUrl: string;
  resumeRoute: string;
  resumePdfPath: string;
  resumeFileName: string;
  currentFocus: string[];
  areasOfInterest: string[];
  metadataNotes: { label: string; value: string }[];
}

export const PROFILE: ProfileConfig = {
  shortName: 'Yashwanth Reddy',
  fullName: 'P Balaji Yashwanth Reddy',
  degree: 'B.Tech CSE (AI & ML)',
  university: 'CHRIST University, Bengaluru',
  location: 'Bengaluru, India',
  headline: ['Understanding data.', 'Building intelligence.'],
  subheadline:
    'Interested in machine learning, statistical learning and transforming data into meaningful insights and intelligent applications.',
  supportingIntro:
    'I am a Computer Science and Engineering student specialising in Artificial Intelligence and Machine Learning, interested in understanding patterns in data, developing predictive models and building intelligent solutions to real-world problems.',
  aboutParagraphs: [
    'My work sits at the intersection of applied machine learning, statistical analysis, and backend systems engineering. Rather than treating models in isolation, I focus on how data pipelines, feature representations, and inference infrastructure behave end to end.',
    'Currently pursuing my B.Tech in Computer Science and Engineering (AI & ML) at CHRIST University, Bengaluru, I have built projects ranging from dual-modal acoustic-visual ML pipelines for edge hardware to complexity-aware semantic caching gateways for LLM inference and full-stack academic systems.',
  ],
  email: 'yashureddy4044@gmail.com',
  phone: '+91 9121580133',
  githubUrl: 'https://github.com/YashwanthReddyPuli',
  linkedinUrl: 'https://www.linkedin.com/in/p-balaji-yashwanth-reddy-455586315/',
  resumeRoute: '/resume',
  resumePdfPath: '/P_Balaji_Yashwanth_Reddy_Resume.pdf',
  resumeFileName: 'P_Balaji_Yashwanth_Reddy_Resume.pdf',
  currentFocus: [
    'Sensor-fusion ML & edge inference',
    'Semantic caching & LLM routing systems',
    'Image-based Structural Health Monitoring',
    'Statistical learning & experimental rigor',
  ],
  areasOfInterest: [
    'Machine Learning',
    'Data Science & EDA',
    'Statistical Analysis',
    'Computer Vision',
    'Deep Learning',
    'Applied AI & Backend Systems',
  ],
  metadataNotes: [
    { label: 'DEGREE', value: 'B.Tech CSE (AIML), 2024–2028' },
    { label: 'INSTITUTION', value: 'CHRIST University, Bengaluru' },
    { label: 'FOCUS', value: 'ML, Applied Systems & Data Science' },
    { label: 'PRIMARY STACK', value: 'Python, FastAPI, TensorFlow, React' },
  ],
};
