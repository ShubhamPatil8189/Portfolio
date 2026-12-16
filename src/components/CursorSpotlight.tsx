import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';

export function CursorSpotlight() {
  const [coords, setCoords] = useState<{ x: number; y: number; visible: boolean }>({
    x: -500,
    y: -500,
    visible: false,
  });
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMove = (e: PointerEvent) => {
      setCoords({ x: e.clientX, y: e.clientY, visible: true });
    };
    const handleLeave = () => {
      setCoords((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-indigo-500 via-cyan-400 to-indigo-400 z-50 pointer-events-none"
      />
      {!prefersReducedMotion && coords.visible && (
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-30 transition-opacity duration-300"
          style={{
            background: `radial-gradient(520px circle at ${coords.x}px ${coords.y}px, rgba(99, 102, 241, 0.065), transparent 65%)`,
          }}
        />
      )}
    </>
  );
}
