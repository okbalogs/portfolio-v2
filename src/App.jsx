import { useEffect, useRef, useState } from 'react';
import Preloader from './components/Preloader';
import Cursor from './components/Cursor';
import ThemeToggle from './components/ThemeToggle';
import Cover from './components/Cover';
import Marquee from './components/Marquee';
import About from './components/About';
import Flagship from './components/Flagship';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Learning from './components/Learning';
import Contact from './components/Contact';
import EndOfPaper from './components/EndOfPaper';
import { initScrollEffects } from './lib/motion';

export default function App() {
  const [ready, setReady] = useState(false);
  const main = useRef(null);

  useEffect(() => {
    if (!ready) return;
    return initScrollEffects();
  }, [ready]);

  return (
    <>
      <Preloader onDone={() => setReady(true)} />
      <Cursor />
      <ThemeToggle />
      <div className="paper">
        <Cover ready={ready} />
        <Marquee />
        <main ref={main}>
          <About />
          <Flagship />
          <Projects />
          <Experience />
          <Learning />
          <Contact />
        </main>
        <EndOfPaper />
      </div>
    </>
  );
}
