import { About } from '../components/About';
import { Contact } from '../components/Contact';
import { Education } from '../components/Education';
import { Hero } from '../components/Hero';
import { Projects } from '../components/Projects';
import { Research } from '../components/Research';
import { Skills } from '../components/Skills';

export function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Research />
      <Education />
      <Contact />
    </main>
  );
}
