import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PageLoader } from './components/PageLoader';
import { CursorSpotlight } from './components/CursorSpotlight';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { GitHubActivity } from './components/GitHubActivity';
import { Contact } from './components/Contact';
import { PROFILE } from './data/portfolioData';

export function App() {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#06070a] text-[#f4f5f7]">
        <PageLoader />
        <CursorSpotlight />
        <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />
        <CommandPalette
          open={commandOpen}
          onOpen={() => setCommandOpen(true)}
          onClose={() => setCommandOpen(false)}
        />

        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Achievements />
          <GitHubActivity />
          <Contact />
        </main>

        <footer className="border-t border-white/[0.06] py-8 px-4 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-[1600px] flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-mono text-zinc-500">
            <span>
              © {new Date().getFullYear()} {PROFILE.name}
            </span>
            <span>{PROFILE.location}</span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
