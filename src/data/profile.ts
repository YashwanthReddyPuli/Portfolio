export interface ProfileConfig {
  monogram: string;
  shortName: string;
  fullName: string;
  firstName: string;
  lastName: string;
  availability: string;
  designation: string;
  heroDescription: string;
  degreeShort: string;
  degree: string;
  degreePeriod: string;
  university: string;
  location: string;
  resumeSummary: string;
  aboutPhilosophy: string;
  aboutParagraphs: string[];
  coreStackGroups: { category: string; items: string }[];
  interests: string;
  exploring: string;
}

export const PROFILE: ProfileConfig = {
  monogram: 'YR',
  shortName: 'Yashwanth Reddy',
  fullName: 'P Balaji Yashwanth Reddy',
  firstName: 'Yashwanth',
  lastName: 'Reddy',
  availability: 'Available for AI/ML internships',
  designation: 'Machine Learning Engineer',
  heroDescription:
    'I build machine learning systems that interpret the physical world and make AI applications more reliable.',
  degreeShort: 'Computer Science & AI/ML',
  degree: 'B.Tech CSE (AI & ML)',
  degreePeriod: '2024–2028',
  university: 'CHRIST University, Bengaluru',
  location: 'Bengaluru, India',
  resumeSummary:
    'AI/ML-focused Computer Science and Engineering undergraduate at CHRIST University with internship experience at YoungMinds Technology Solutions and hands-on project experience across machine learning, computer vision, and LLM systems. Worked on predictive models and LIME-based explanations for agricultural decision support, a dual-modal audio–image pipeline for produce quality assessment, and a risk-aware semantic caching system for LLM applications. Combines practical experience in model development, data analysis, and Python-based AI application development.',
  aboutPhilosophy:
    'Understand the data distribution first, choose the simplest model that respects the constraints, and build systems that hold up in production.',
  aboutParagraphs: [
    'My work sits at the intersection of applied machine learning, statistical analysis, and backend systems engineering. Rather than treating models in isolation, I focus on how data pipelines, feature representations, and inference infrastructure behave end to end.',
    'Currently pursuing my B.Tech in Computer Science and Engineering (AI & ML) at CHRIST University, Bengaluru, I have built projects ranging from dual-modal acoustic-visual ML pipelines for edge hardware to complexity-aware semantic caching gateways for LLM inference and full-stack academic systems.',
  ],
  coreStackGroups: [
    {
      category: 'Machine Learning & Data Science',
      items:
        'Python · NumPy · Pandas · Scikit-learn · Statistical Analysis · Exploratory Data Analysis (EDA)',
    },
    {
      category: 'Deep Learning & AI',
      items: 'PyTorch · TensorFlow · OpenCV · Computer Vision · Deep Learning',
    },
    {
      category: 'LLM & Applied AI',
      items: 'LangChain · LLM Applications · Semantic Search · Vector Databases',
    },
  ],
  interests:
    'Machine Learning, Data Science, Statistical Learning, Deep Learning, Computer Vision, Applied AI, Model Evaluation and Data Engineering.',
  exploring:
    'Edge AI & Sensor Fusion, LLM Inference Optimization, Semantic Caching, Retrieval-Augmented Generation (RAG), MLOps and Production ML Systems.',
};
