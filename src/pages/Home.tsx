import { About } from '../components/sections/About';
import { Contact } from '../components/sections/Contact';
import { Expertise } from '../components/sections/Expertise';
import { Hero } from '../components/sections/Hero';
import { SelectedWork } from '../components/sections/SelectedWork';

export function Home() {
  return (
    <main id="main-content">
      <Hero />
      <SelectedWork />
      <About />
      <Expertise />
      <Contact />
    </main>
  );
}
