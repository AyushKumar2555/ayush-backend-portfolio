import { useEffect, useRef, useState } from 'react';

const LERP = 0.15;
const DOT_SIZE = 6;
const RING_SIZE = 36;
const RING_HOVER = 52;

const isInteractive = (el) =>
  el?.closest('a, button, input, textarea, select, label, [role="button"], [data-cursor="pointer"]');

const CustomCursor = () => {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const glowRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const frame = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reducedMotion) return undefined;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const animate = () => {
      pos.current.x += (target.current.x - pos.current.x) * LERP;
      pos.current.y += (target.current.y - pos.current.y) * LERP;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px)`;
      }
      frame.current = requestAnimationFrame(animate);
    };
    frame.current = requestAnimationFrame(animate);

    const onMove = (e) => {
      const { clientX: x, clientY: y } = e;
      target.current = { x, y };

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${x}px, ${y}px)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${x - 150}px, ${y - 150}px)`;
      }

      setHovering(Boolean(isInteractive(e.target)));
      setVisible(true);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove);
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      cancelAnimationFrame(frame.current);
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
    };
  }, []);

  if (!enabled) return null;

  const ringPx = hovering ? RING_HOVER : RING_SIZE;

  return (
    <>
      <div
        ref={glowRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] mix-blend-screen hidden md:block transition-opacity duration-300"
        style={{
          opacity: visible ? 1 : 0,
          width: 300,
          height: 300,
          background: 'radial-gradient(circle, rgba(var(--accent-rgb), 0.1) 0%, transparent 70%)',
        }}
      />

      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block transition-[width,height,opacity,border-color,background,box-shadow] duration-200 ease-out"
        style={{
          opacity: visible ? 1 : 0,
          width: ringPx,
          height: ringPx,
          marginLeft: -ringPx / 2,
          marginTop: -ringPx / 2,
          borderRadius: '50%',
          border: `1.5px solid rgba(var(--accent-rgb), ${hovering ? 0.9 : 0.55})`,
          background: hovering ? 'rgba(var(--accent-rgb), 0.06)' : 'transparent',
          boxShadow: hovering
            ? '0 0 20px rgba(var(--accent-rgb), 0.25)'
            : '0 0 12px rgba(var(--accent-rgb), 0.1)',
        }}
      />

      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[10000] hidden md:block transition-[width,height,opacity] duration-200"
        style={{
          opacity: visible ? 1 : 0,
          width: hovering ? DOT_SIZE + 2 : DOT_SIZE,
          height: hovering ? DOT_SIZE + 2 : DOT_SIZE,
          marginLeft: hovering ? -(DOT_SIZE + 2) / 2 : -DOT_SIZE / 2,
          marginTop: hovering ? -(DOT_SIZE + 2) / 2 : -DOT_SIZE / 2,
          borderRadius: '50%',
          background: 'var(--accent)',
          boxShadow: '0 0 8px rgba(var(--accent-rgb), 0.6)',
        }}
      />
    </>
  );
};

export default CustomCursor;
