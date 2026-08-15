import { useEffect } from 'react';
import { ScrollTrigger } from '../../animations/gsapSetup';
import Navbar from './Navbar';
import Footer from './Footer';
import Loader from './Loader';
import ScrollProgress from './ScrollProgress';
import PageWipe from './PageWipe';
import CursorTrail from './CursorTrail';

export default function SiteLayout({ children }) {
  useEffect(() => {
    // Text length changes between languages, image loads, and font swaps can
    // all shift section heights — refresh once everything has settled so the
    // pinned ScrollTriggers (baking / decorating) measure correctly.
    function onLoad() {
      ScrollTrigger.refresh();
    }
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  return (
    <>
      <ScrollProgress />
      <Loader />
      <PageWipe />
      <CursorTrail />
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
