import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Capabilities from './components/Capabilities';
import Experience from './components/Experience';
import WorkflowAnimation from './components/WorkflowAnimation';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-dvh bg-white text-[#0a0a0a]">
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
  );
}
