import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Download, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/profile';

const RESUME_EDUCATION = [
  {
    institution: 'CHRIST University, Bengaluru',
    qualification: 'B.Tech in Computer Science and Engineering (AI & ML)',
    period: '2024–2028',
    metric: 'CGPA 3.6/4',
  },
  {
    institution: 'Narayana Junior College, Guntur',
    qualification: 'Intermediate (Mathematics, Physics and Chemistry)',
    period: '2022–2024',
    metric: '935/1000',
  },
  {
    institution: 'Dr. K.K.R. Gowtham School, Guntur',
    qualification: 'Secondary School Certificate (SSC)',
    period: '2021–2022',
    metric: '554/600',
  },
];

const RESUME_EXPERIENCE = [
  {
    role: 'AI/ML Intern — YoungMinds Technology Solutions Pvt. Ltd.',
    period: '10 Apr – 25 May 2026',
    bullets: [
      'Co-developed a Flask application that helps farmers choose crops, predict next-day rainfall and estimate harvest yields from soil, climate and historical data.',
      'Used an XGBoost classifier to recommend one of 22 crops from seven inputs, including soil nutrients, pH, temperature, humidity and rainfall.',
      'Integrated a neural network that estimates rain probability from 18 weather features and a Random Forest regressor that predicts crop yield by region.',
      'Used LIME plots to explain how soil and weather inputs influenced individual predictions.',
    ],
  },
];

const RESUME_SKILLS = [
  {
    category: 'Programming Languages',
    items: 'Python, SQL, C, Java, JavaScript, TypeScript, HTML, CSS',
  },
  {
    category: 'Machine Learning & Data Science',
    items:
      'Scikit-learn, XGBoost, Random Forest, SVM, Pandas, NumPy, EDA, Feature Engineering, Model Evaluation',
  },
  {
    category: 'Deep Learning & AI',
    items: 'TensorFlow, Keras, ANN, LSTM/RNN, MobileNetV2, OpenCV, LIME, Computer Vision, LLMs',
  },
  {
    category: 'Frameworks & Development',
    items: 'FastAPI, Flask, React, Node.js, Express, REST APIs',
  },
  {
    category: 'Databases & Tools',
    items: 'MySQL, MongoDB, PostgreSQL, Qdrant, Docker, Git, Linux, Prometheus, Grafana',
  },
];

const RESUME_PROJECTS = [
  {
    title: 'TapEye — Multimodal Produce Quality Assessment',
    stack: 'Python, TensorFlow, scikit-learn, OpenCV, librosa, FastAPI',
    githubUrl: PROFILE.githubUrl,
    bullets: [
      'Built a prototype that grades produce from a photograph and an audio recording of a tap.',
      'Extracted mel-frequency cepstral coefficients (MFCCs), spectral features and signal energy from tap recordings to train an acoustic classifier.',
      'Fine-tuned MobileNetV2 to identify visible defects and combined its class probabilities with the acoustic predictions using logistic regression.',
      'Compared the audio, image and combined models using per-class precision, recall, F1 scores and confusion matrices across three quality grades.',
    ],
  },
  {
    title: 'SentinelCache — Semantic Caching for LLM APIs',
    stack: 'Python, FastAPI, Qdrant, sentence-transformers, Groq, Prometheus, Grafana',
    githubUrl: PROFILE.githubUrl,
    bullets: [
      'Built a gateway that searches Qdrant for similar prompts before routing a request to a language model. Raised the similarity threshold for sensitive actions such as transfers and refunds.',
      'Added checks for negation and changed identifiers so that requests with similar wording but different intent or account details trigger a fresh response.',
      'Benchmarked three cache policies on 45 labelled prompt pairs. Compared with a fixed threshold, the guarded policy reduced false matches from five to zero while recall fell from 20% to 12%.',
      'Tracked cache hits, response times and model usage with Prometheus and Grafana.',
    ],
  },
  {
    title: 'Vernacular Grievance Chatbot — Civic Complaint Routing',
    stack: 'Next.js, TypeScript, Supabase, PostgreSQL, LLM APIs',
    githubUrl: PROFILE.githubUrl,
    bullets: [
      'Built a classifier that routes complaints in English, Hindi and Telugu to six civic departments. Keyword matching supports native scripts, Romanised text and mixed-language requests.',
      'Used a language model to resolve ambiguous matches and draft tickets with the issue, location, urgency and requested action.',
      'Displayed matched keywords and candidate categories so residents could review the routing decision, correct uncertain classifications and edit tickets before submission.',
      'Created a department dashboard to filter submitted tickets by category and status.',
    ],
  },
  {
    title: 'EduBase — Academic Management Portal',
    stack: 'React, TypeScript, Node.js, MongoDB, Docker, Jest, Supertest',
    bullets: [
      'Co-developed an academic portal with separate student, faculty and administrator views for attendance, gradebooks and transcripts.',
      'Built REST APIs with role-based access controls, JWT authentication and audit logs for academic records.',
      'Used MongoDB aggregation pipelines to calculate academic statistics and Server-Sent Events to refresh dashboards when records changed.',
      'Wrote API integration tests with Jest and Supertest and packaged the application with Docker.',
    ],
  },
];

export function Resume() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="mx-auto max-w-4xl px-5 pb-20 pt-10 sm:px-8">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/"
          className="editorial-link inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--text-muted)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={PROFILE.resumePdfPath}
            download={PROFILE.resumeFileName}
            className="inline-flex items-center gap-2 rounded border border-[var(--accent-muted)] bg-[var(--accent-muted)] px-4 py-2 font-mono-tech text-xs text-[var(--bg-primary)] transition-opacity hover:opacity-90"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download PDF</span>
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded border border-[var(--text-primary)] px-4 py-2 font-mono-tech text-xs text-[var(--text-primary)] transition-colors hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print</span>
          </button>
        </div>
      </div>

      <article className="editorial-panel rounded-xl p-6 sm:p-10">
        <header className="border-b border-[var(--border-hairline)] pb-6">
          <h1 className="font-serif-editorial text-3xl text-[var(--text-primary)] sm:text-4xl">
            {PROFILE.fullName}
          </h1>
          <p className="mt-1 font-mono-tech text-xs text-[var(--accent-muted)]">
            Machine Learning Engineering | Computer Vision | Applied AI
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono-tech text-xs text-[var(--text-muted)]">
            <span>{PROFILE.location}</span>
            <span>{PROFILE.phone}</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="editorial-link text-[var(--text-primary)]"
            >
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
            >
              GitHub
            </a>
            <Link to="/" className="editorial-link">
              Portfolio
            </Link>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="mt-6 border-b border-[var(--border-hairline)] pb-6">
          <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-muted)]">
            Professional Summary
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-primary)]">
            AI/ML-focused Computer Science and Engineering undergraduate at CHRIST University with
            internship experience at YoungMinds Technology Solutions and hands-on project experience
            across machine learning, computer vision, and LLM systems. Worked on predictive models
            and LIME-based explanations for agricultural decision support, a dual-modal audio–image
            pipeline for produce quality assessment, and a risk-aware semantic caching system for
            LLM applications. Combines practical experience in model development, data analysis, and
            Python-based AI application development.
          </p>
        </section>

        {/* Education */}
        <section className="mt-6 border-b border-[var(--border-hairline)] pb-6">
          <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-muted)]">
            Education
          </h2>
          <div className="mt-3 space-y-4">
            {RESUME_EDUCATION.map((edu) => (
              <div
                key={edu.institution}
                className="flex flex-col justify-between gap-1 sm:flex-row"
              >
                <div>
                  <h3 className="font-serif-editorial text-lg text-[var(--text-primary)]">
                    {edu.institution}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)]">{edu.qualification}</p>
                </div>
                <div className="font-mono-tech text-xs sm:text-right">
                  <p className="text-[var(--text-muted)]">{edu.period}</p>
                  <p className="text-[var(--accent-muted)]">{edu.metric}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mt-6 border-b border-[var(--border-hairline)] pb-6">
          <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-muted)]">
            Experience
          </h2>
          <div className="mt-3 space-y-4">
            {RESUME_EXPERIENCE.map((exp) => (
              <div key={exp.role}>
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="font-serif-editorial text-lg text-[var(--text-primary)]">
                    {exp.role}
                  </h3>
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mt-6 border-b border-[var(--border-hairline)] pb-6">
          <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-muted)]">
            Technical Skills
          </h2>
          <div className="mt-3 space-y-2.5 text-sm">
            {RESUME_SKILLS.map((skill) => (
              <div key={skill.category}>
                <p className="font-mono-tech text-xs font-medium text-[var(--text-primary)]">
                  {skill.category}:
                </p>
                <p className="mt-0.5 text-[var(--text-muted)]">{skill.items}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mt-6">
          <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-muted)]">
            Projects
          </h2>
          <div className="mt-3 space-y-6 text-sm">
            {RESUME_PROJECTS.map((proj) => (
              <div key={proj.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif-editorial text-lg text-[var(--text-primary)]">
                    {proj.title}
                  </h3>
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--accent-muted)]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
                <p className="mt-0.5 font-mono-tech text-xs text-[var(--accent-muted)]">
                  {proj.stack}
                </p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed text-[var(--text-muted)]">
                  {proj.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
