import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Capabilities from './components/Capabilities';
import Experience from './components/Experience';
import WorkflowAnimation from './components/WorkflowAnimation';
import Footer from './components/Footer';
import { useDayNightTheme } from './hooks/useDayNightTheme';

export default function App() {
  const { mode, theme, cycleMode, celestial } = useDayNightTheme();

  return (
    <div className="min-h-dvh bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors">
      <Navbar />
      <main id="main-content">
        <Hero mode={mode} theme={theme} cycleMode={cycleMode} celestial={celestial} />
        <Projects />
        <Capabilities />
        <Experience />
        <WorkflowAnimation />
      </main>
      <Footer />
    </div>
  );
}
