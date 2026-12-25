export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  contributions: string[];
  technologies: string[];
  /** Preserved for the /resume route without altering Resume.tsx. */
  bullets: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'youngminds-intern',
    role: 'AI/ML Intern',
    company: 'YoungMinds Technology Solutions Pvt. Ltd.',
    period: '10 Apr – 25 May 2026',
    description:
      'Co-developed a Flask application that helps farmers choose crops, predict rainfall and estimate harvest yields using soil and weather data.',
    contributions: [
      'Used XGBoost to recommend crops across 22 categories.',
      'Integrated rainfall and crop yield prediction models.',
      'Used LIME to explain how individual inputs influenced model predictions.',
    ],
    technologies: ['Python', 'Flask', 'XGBoost', 'Random Forest', 'LIME'],
    bullets: [
      'Co-developed a Flask application that helps farmers choose crops, predict next-day rainfall and estimate harvest yields from soil, climate and historical data.',
      'Used an XGBoost classifier to recommend one of 22 crops from seven inputs, including soil nutrients, pH, temperature, humidity and rainfall.',
      'Integrated a neural network that estimates rain probability from 18 weather features and a Random Forest regressor that predicts crop yield by region.',
      'Used LIME plots to explain how soil and weather inputs influenced individual predictions.',
    ],
  },
];
