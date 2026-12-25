import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { PageMetadata } from './components/layout/PageMetadata';
import { Home } from './pages/Home';

const Resume = lazy(() => import('./pages/Resume').then(m => ({ default: m.Resume })));
const CaseStudy = lazy(() => import('./pages/CaseStudy').then(m => ({ default: m.CaseStudy })));

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="flex min-h-[100svh] flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
          <a href="#main-content" className="ds-skip-link">
            Skip to content
          </a>
          <PageMetadata />
          <Navbar />
          <div className="flex-1">
            <Suspense fallback={<p role="status" className="sr-only">Loading page…</p>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/work/:slug" element={<CaseStudy />} />
                <Route path="/resume" element={<Resume />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </Suspense>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
