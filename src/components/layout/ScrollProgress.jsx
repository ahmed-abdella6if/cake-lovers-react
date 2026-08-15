import { useEffect, useRef } from 'react';

export default function ScrollProgress() {
  const fillRef = useRef(null);

  useEffect(() => {
    function update() {
      const h = document.documentElement;
      const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      if (fillRef.current) fillRef.current.style.width = `${scrolled}%`;
    }
    document.addEventListener('scroll', update, { passive: true });
    return () => document.removeEventListener('scroll', update);
  }, []);

  return (
    <div id="scroll-progress">
      <div id="scroll-progress-fill" ref={fillRef} />
    </div>
  );
}
