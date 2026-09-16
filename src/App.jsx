import { useCallback, useEffect, useState } from 'react';
import { SmoothScrollProvider, useLenis } from './context/SmoothScrollContext';
import Preloader from './components/ui/Preloader';
import CustomCursor from './components/ui/CustomCursor';
import ScrollProgress from './components/ui/ScrollProgress';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AppRouter from './router/AppRouter';

function Shell() {
  const [revealed, setRevealed] = useState(false);
  const [preloading, setPreloading] = useState(true);
  const lenis = useLenis();

  // Lock scrolling while the preloader is visible
  useEffect(() => {
    if (!lenis) return;
    if (preloading) lenis.stop();
    else lenis.start();
  }, [lenis, preloading]);

  const handleReveal = useCallback(() => setRevealed(true), []);
  const handleFinish = useCallback(() => setPreloading(false), []);

  return (
    <>
      {preloading && <Preloader onReveal={handleReveal} onFinish={handleFinish} />}
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      {revealed && (
        <>
          <AppRouter />
          <Footer />
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <SmoothScrollProvider>
      <Shell />
    </SmoothScrollProvider>
  );
}
