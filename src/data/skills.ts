export interface SkillGroup {
  id: string;
  category: string;
  annotation: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    category: 'Programming',
    annotation: '01 / LANGUAGES',
    items: ['Python', 'C', 'Java (OOP)', 'JavaScript', 'TypeScript', 'SQL', 'HTML / CSS'],
  },
  {
    id: 'data-science',
    category: 'Data Science',
    annotation: '02 / ANALYSIS & DATA',
    items: [
      'NumPy',
      'Pandas',
      'SQL',
      'Data Cleaning',
      'Exploratory Data Analysis',
      'Data Visualisation',
      'Big Data Analytics',
      'MATLAB',
    ],
  },
  {
    id: 'machine-learning',
    category: 'Machine Learning',
    annotation: '03 / CLASSICAL & APPLIED ML',
    items: [
      'Scikit-learn',
      'Support Vector Machines (SVM)',
      'Random Forest',
      'Regression & Classification',
      'Feature Engineering',
      'Model Evaluation',
      'Semantic Caching & LLM Routing',
    ],
  },
  {
    id: 'deep-learning',
    category: 'Deep Learning & Vision',
    annotation: '04 / NEURAL ARCHITECTURES',
    items: [
      'TensorFlow',
      'OpenCV',
      'Convolutional Neural Networks (CNNs)',
      'MobileNetV2 Transfer Learning',
      'LSTM',
      'Acoustic Feature Extraction (librosa)',
    ],
  },
  {
    id: 'systems-backend',
    category: 'Backend & Databases',
    annotation: '05 / INFRASTRUCTURE',
    items: [
      'FastAPI',
      'Node.js & Express',
      'React & Angular',
      'Qdrant (Vector DB)',
      'PostgreSQL',
      'MongoDB',
      'Firebase',
      'RESTful API Design',
    ],
  },
  {
    id: 'tools-cs',
    category: 'Tools & Core CS',
    annotation: '06 / ENVIRONMENT & FOUNDATIONS',
    items: [
      'Git & GitHub',
      'Docker',
      'Jupyter Notebook',
      'VS Code',
      'Linux',
      'Data Structures & Algorithms',
      'DBMS & Computer Networks',
    ],
  },
];
