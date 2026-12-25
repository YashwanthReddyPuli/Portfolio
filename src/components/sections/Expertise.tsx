import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, BrainCircuit, ChartNoAxesColumn, Cpu,
  Database, GitFork, Layers, Link2, MessagesSquare, ScanSearch, ScatterChart,
  type LucideIcon,
} from 'lucide-react';
import { FEATURED_PROJECTS } from '../../data/projects';
import { SKILL_CATEGORIES } from '../../data/skills';
import { Container } from '../layout/Container';
import './Toolkit.css';

const labels: Record<string, string> = {
  'deep-learning-cv': 'Deep Learning & Vision',
  'backend-databases': 'Backend & Data',
  'development-infrastructure': 'Dev & Infrastructure',
};

// Use pictograms for concepts and tools without a local brand mark.
// Adapted artwork from Devicon 2.18.0, see public/toolkit/LICENSE.txt.
const symbols: Record<string, LucideIcon> = {
  SQL: Database, XGBoost: GitFork, LIME: ScanSearch, MobileNetV2: Cpu,
  LangChain: Link2, Embeddings: ScatterChart, 'Semantic Caching': Layers,
  Qdrant: BrainCircuit, 'LLM APIs': MessagesSquare,
};

const tints: Record<string, string> = {
  python: '#559fda', sql: '#56b9ea', c: '#90bbff', java: '#ef7050',
  javascript: '#f0db4f', typescript: '#338df0', scikitlearn: '#ffa33a',
  xgboost: '#5ed8ac', pandas: '#9986ff', numpy: '#55afff', lime: '#b1db60',
  tensorflow: '#ff8c21', keras: '#ff3434', pytorch: '#ff5836', opencv: '#67baef',
  mobilenetv2: '#ac97ff', langchain: '#5dcec0', embeddings: '#9d85ff',
  semanticcaching: '#64bef6', qdrant: '#f66192', llmapis: '#62d7a4',
  fastapi: '#23c4aa', flask: '#cbcddd', nodejs: '#74c456', postgresql: '#6eace5',
  mysql: '#58bbd8', mongodb: '#55bd54', react: '#61dafb', docker: '#25adff',
  git: '#ff623c', linux: '#ffbf36',
};

function useProximity() {
  const frame = useRef(0);
  function cancel() {
    cancelAnimationFrame(frame.current);
  }
  useEffect(() => cancel, []);

  function reset(event: PointerEvent<HTMLDivElement>) {
    cancel();
    event.currentTarget.querySelectorAll<HTMLElement>('.tk-anchor').forEach(node => {
      for (const key of ['--near', '--dx', '--dy']) node.style.removeProperty(key);
    });
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const { currentTarget, clientX, clientY } = event;
    cancel();
    frame.current = requestAnimationFrame(() => {
      // Measure stationary wrappers before updating any moving artwork.
      const nodes = currentTarget.querySelectorAll<HTMLElement>('.tk-anchor');
      const positions = Array.from(nodes, node => {
        const box = node.getBoundingClientRect();
        const x = clientX - box.left - box.width / 2;
        const y = clientY - box.top - box.height / 2;
        const distance = Math.hypot(x, y);
        const radius = Math.max(185, box.width * 3.6);
        const near = Math.max(0, 1 - distance / radius) ** 2;
        const pull = near * Math.min(.19, 10 / Math.max(1, distance));
        return { node, near, dx: x * pull, dy: y * pull };
      });
      for (const { node, near, dx, dy } of positions) {
        node.style.setProperty('--near', near.toFixed(3));
        node.style.setProperty('--dx', dx.toFixed(2) + 'px');
        node.style.setProperty('--dy', dy.toFixed(2) + 'px');
      }
    });
  }
  return { onPointerMove: move, onPointerLeave: reset, onPointerCancel: reset };
}

function Tool({ name, index }: { name: string; index: number }) {
  const project = FEATURED_PROJECTS.find(p => p.caseStudyRoute && p.technologies.includes(name));
  const SymbolIcon = symbols[name];
  const file = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  const [failed, setFailed] = useState(false);
  const mark = (
    <>
      <span className="tk-anchor">
        <span className="tk-mark">
          {SymbolIcon ? <SymbolIcon aria-hidden strokeWidth={1.45} /> :
            failed ? <ChartNoAxesColumn aria-hidden /> :
            <img alt="" draggable={false} src={`/toolkit/${file}.svg`} onError={() => setFailed(true)} />}
        </span>
      </span>
      <span className="tk-name">{name}{project && <ArrowUpRight aria-hidden size={13} />}</span>
    </>
  );
  return (
    <li style={{ '--tint': tints[file], '--i': index } as CSSProperties}>
      {project?.caseStudyRoute ? (
        <Link to={project.caseStudyRoute} aria-label={`${name} — ${project.title} case study`}>
          {mark}
          <span className="tk-project">{project.previewId === 'vernacular' ? 'Vernacular Chatbot' : project.title}</span>
        </Link>
      ) : <div>{mark}</div>}
    </li>
  );
}

export function Expertise() {
  const [active, setActive] = useState('machine-learning');
  const selected = SKILL_CATEGORIES.find(c => c.id === active) ?? SKILL_CATEGORIES[0];
  const proximity = useProximity();
  const pending = useRef<number | undefined>(undefined);
  function cancelHover() {
    window.clearTimeout(pending.current);
  }
  useEffect(() => cancelHover, []);

  return (
    <section id="expertise" aria-labelledby="skills-heading" className="py-16 md:py-24 lg:py-[120px]">
      <Container>
        <header className="mb-10 md:mb-14">
          <p className="font-[var(--font-mono)] text-[13px] tracking-[0.04em] text-[var(--color-text-muted)]">
            03 / SKILLS
          </p>
          <h2 id="skills-heading" className="mt-4 font-[var(--font-display)] text-[clamp(2.5rem,5.8vw,4.75rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[var(--color-text)]">
            Toolkit<span className="text-[var(--color-accent)]">.</span>
          </h2>
        </header>
        <div className="tk-layout">
          <div className="tk-list" role="group" aria-label="Skill categories">
            {SKILL_CATEGORIES.map(c => (
              <button key={c.id} type="button" aria-pressed={c.id === selected.id}
                aria-controls="tk-display"
                onPointerEnter={e => {
                  if (e.pointerType !== 'mouse') return;
                  cancelHover();
                  pending.current = window.setTimeout(() => setActive(c.id), 130);
                }}
                onPointerLeave={cancelHover}
                onClick={() => { cancelHover(); setActive(c.id); }}>
                <span aria-hidden>{c.number}</span>
                {labels[c.id] ?? c.name}
                <ArrowRight aria-hidden strokeWidth={1.5} />
              </button>
            ))}
          </div>
          <div {...proximity} id="tk-display" aria-live="polite" aria-atomic="true">
            <ul key={selected.id} style={{ '--cycle': selected.items.length * 6 + 's' } as CSSProperties} aria-label={selected.name}>
              {selected.items.map((name, index) => <Tool key={name} index={index} name={name} />)}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
