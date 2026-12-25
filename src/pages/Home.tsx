import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { About } from '../components/sections/About';
import { Contact } from '../components/sections/Contact';
import { Expertise } from '../components/sections/Expertise';
import { Hero } from '../components/sections/Hero';
import { SelectedWork } from '../components/sections/SelectedWork';

const positions = new Map<string, number>();

export function Home() {
  const { hash, key, state } = useLocation();
  useLayoutEffect(() => {
    const saved = positions.get(key) ?? positions.get(state?.restoreKey);
    if (saved !== undefined) {
      window.scrollTo({ top: saved, behavior: 'instant' });
    } else if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }
    // Layout cleanup runs before the outgoing page loses its height.
    return () => {
      positions.set(key, window.scrollY);
      if (positions.size > 32) positions.delete(positions.keys().next().value!);
    };
  }, [hash, key, state]);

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
