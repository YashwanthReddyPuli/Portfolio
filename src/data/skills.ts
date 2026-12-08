export interface SkillItem {
  name: string;
  iconUrl: string;
  invertOnDark?: boolean;
}

export interface SkillGroup {
  id: string;
  number: string;
  category: string;
  subtitle: string;
  iconName: 'code' | 'chart' | 'database' | 'cloud' | 'grid';
  items: SkillItem[];
}

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    number: '01 / 05',
    category: 'Languages',
    subtitle: 'The languages I use to build, experiment and bring ideas to life.',
    iconName: 'code',
    items: [
      { name: 'Python', iconUrl: `${DEVICON}/python/python-original.svg` },
      { name: 'C', iconUrl: `${DEVICON}/c/c-original.svg` },
      { name: 'C++', iconUrl: `${DEVICON}/cplusplus/cplusplus-original.svg` },
      { name: 'Java', iconUrl: `${DEVICON}/java/java-original.svg` },
      { name: 'JavaScript', iconUrl: `${DEVICON}/javascript/javascript-original.svg` },
      { name: 'TypeScript', iconUrl: `${DEVICON}/typescript/typescript-original.svg` },
      { name: 'HTML', iconUrl: `${DEVICON}/html5/html5-original.svg` },
      { name: 'CSS', iconUrl: `${DEVICON}/css3/css3-original.svg` },
      { name: 'Lua', iconUrl: `${DEVICON}/lua/lua-original.svg` },
    ],
  },
  {
    id: 'ml-data',
    number: '02 / 05',
    category: 'ML & Data Science',
    subtitle: 'Building intelligent systems with data.',
    iconName: 'chart',
    items: [
      { name: 'PyTorch', iconUrl: `${DEVICON}/pytorch/pytorch-original.svg` },
      { name: 'TensorFlow', iconUrl: `${DEVICON}/tensorflow/tensorflow-original.svg` },
      { name: 'Scikit-learn', iconUrl: `${DEVICON}/scikitlearn/scikitlearn-original.svg` },
      { name: 'Pandas', iconUrl: `${DEVICON}/pandas/pandas-original.svg` },
      { name: 'NumPy', iconUrl: `${DEVICON}/numpy/numpy-original.svg` },
      { name: 'Matplotlib', iconUrl: `${DEVICON}/matplotlib/matplotlib-original.svg` },
      { name: 'OpenCV', iconUrl: `${DEVICON}/opencv/opencv-original.svg` },
      { name: 'SPSS', iconUrl: 'https://www.ibm.com/favicon.ico' },
      { name: 'Jupyter', iconUrl: `${DEVICON}/jupyter/jupyter-original.svg` },
    ],
  },
  {
    id: 'backend-databases',
    number: '03 / 05',
    category: 'Backend & Databases',
    subtitle: 'Powering applications with reliable data layers.',
    iconName: 'database',
    items: [
      { name: 'FastAPI', iconUrl: `${DEVICON}/fastapi/fastapi-original.svg` },
      { name: 'Node.js', iconUrl: `${DEVICON}/nodejs/nodejs-original.svg` },
      { name: 'React', iconUrl: `${DEVICON}/react/react-original.svg` },
      { name: 'PostgreSQL', iconUrl: `${DEVICON}/postgresql/postgresql-original.svg` },
      { name: 'MySQL', iconUrl: `${DEVICON}/mysql/mysql-original.svg` },
      { name: 'MongoDB', iconUrl: `${DEVICON}/mongodb/mongodb-original.svg` },
      { name: 'SQLite', iconUrl: `${DEVICON}/sqlite/sqlite-original.svg` },
      { name: 'Firebase', iconUrl: `${DEVICON}/firebase/firebase-original.svg` },
      { name: 'Supabase', iconUrl: `${DEVICON}/supabase/supabase-original.svg` },
      { name: 'Qdrant', iconUrl: 'https://qdrant.tech/favicon/favicon-32x32.png' },
    ],
  },
  {
    id: 'infrastructure-tools',
    number: '04 / 05',
    category: 'Infrastructure & Tools',
    subtitle: 'Deploying, building and collaborating at scale.',
    iconName: 'cloud',
    items: [
      { name: 'Docker', iconUrl: `${DEVICON}/docker/docker-original.svg` },
      { name: 'Git', iconUrl: `${DEVICON}/git/git-original.svg` },
      { name: 'GitHub', iconUrl: `${DEVICON}/github/github-original.svg`, invertOnDark: true },
      { name: 'Linux', iconUrl: `${DEVICON}/linux/linux-original.svg` },
      { name: 'VS Code', iconUrl: `${DEVICON}/vscode/vscode-original.svg` },
    ],
  },
  {
    id: 'other-tools',
    number: '05 / 05',
    category: 'Other Tools',
    subtitle: 'Other AI frameworks and workflow tools I use.',
    iconName: 'grid',
    items: [
      { name: 'LangChain', iconUrl: 'https://cdn.simpleicons.org/langchain/1C3C3C', invertOnDark: true },
      { name: 'Streamlit', iconUrl: `${DEVICON}/streamlit/streamlit-original.svg` },
      { name: 'OpenAI', iconUrl: 'https://openai.com/favicon.ico', invertOnDark: true },
      { name: 'Hugging Face', iconUrl: 'https://huggingface.co/favicon.ico' },
      { name: 'Notion', iconUrl: `${DEVICON}/notion/notion-original.svg`, invertOnDark: true },
      { name: 'Linear', iconUrl: 'https://linear.app/favicon.ico', invertOnDark: true },
    ],
  },
];
