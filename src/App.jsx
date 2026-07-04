import { lazy, Suspense, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Experience from './pages/Experience';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import PageLoader from './components/PageLoader';
import CustomCursor from './components/CustomCursor';
import NowBuildingBanner from './components/NowBuildingBanner';
import KonamiTerminal from './components/KonamiTerminal';
import './index.css';

const BackgroundScene = lazy(() => import('./components/three/BackgroundScene'));

function App() {
  const [booted, setBooted] = useState(false);

  return (
    <>
      <PageLoader onComplete={() => setBooted(true)} />
      {booted && (
        <div className="min-h-screen bg-[#050505] text-zinc-100">
          <NowBuildingBanner />
          <CustomCursor />
          <KonamiTerminal />
          <div className="fixed inset-0 grid-bg pointer-events-none opacity-40 z-0" />
          <Suspense fallback={null}>
            <BackgroundScene />
          </Suspense>
          <Navbar />
          <main className="relative z-10 pt-8">
            <Home />
            <About />
            <Experience />
            <Projects />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
