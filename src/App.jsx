import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Capabilities from './components/Capabilities';
import Experience from './components/Experience';
import WorkflowAnimation from './components/WorkflowAnimation';
import Footer from './components/Footer';
import PaperCutBackdrop from './components/PaperCutBackdrop';

export default function App() {
  return (
    <div className="relative min-h-dvh bg-[#FAF8F4] text-[#0a0a0a]">
      <PaperCutBackdrop />
      <div className="relative z-10">
        <Navbar />
        <main id="main-content">
          <Hero />
          <Projects />
          <Capabilities />
          <Experience />
          <WorkflowAnimation />
        </main>
        <Footer />
      </div>
    </div>
  );
}
