export interface SkillCategory {
  id: string;
  number: string;
  name: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    number: '01',
    name: 'Languages',
    items: ['Python', 'SQL', 'C', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'machine-learning',
    number: '02',
    name: 'Machine Learning',
    items: ['Scikit-learn', 'XGBoost', 'Pandas', 'NumPy', 'LIME'],
  },
  {
    id: 'deep-learning-cv',
    number: '03',
    name: 'Deep Learning & Computer Vision',
    items: ['TensorFlow', 'Keras', 'PyTorch', 'OpenCV', 'MobileNetV2'],
  },
  {
    id: 'ai-systems',
    number: '04',
    name: 'AI Systems',
    items: ['LangChain', 'Embeddings', 'Semantic Caching', 'Qdrant', 'LLM APIs'],
  },
  {
    id: 'backend-databases',
    number: '05',
    name: 'Backend & Databases',
    items: ['FastAPI', 'Flask', 'Node.js', 'PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    id: 'development-infrastructure',
    number: '06',
    name: 'Development & Infrastructure',
    items: ['React', 'Docker', 'Git', 'Linux'],
  },
];
