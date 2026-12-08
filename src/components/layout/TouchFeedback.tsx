import { useEffect, useRef, useState } from 'react';

interface TouchRipple {
  id: number;
  x: number;
  y: number;
}

export function TouchFeedback() {
  const [ripples, setRipples] = useState<TouchRipple[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') {
        return;
      }

      if (event.target instanceof Element) {
        const interactive = event.target.closest(
          'a, button, input, select, textarea, summary, [role="button"]',
        );
        if (interactive) {
          interactive.classList.remove('touch-jiggle');
          void interactive.getBoundingClientRect();
          interactive.classList.add('touch-jiggle');
        }
      }

      const id = nextId.current++;
      setRipples((current) => [...current.slice(-2), { id, x: event.clientX, y: event.clientY }]);
    };

    const handleAnimationEnd = (event: AnimationEvent) => {
      if (event.target instanceof Element && event.target.classList.contains('touch-jiggle')) {
        event.target.classList.remove('touch-jiggle');
      }
    };

    document.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('animationend', handleAnimationEnd, true);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('animationend', handleAnimationEnd, true);
    };
  }, []);

  return (
    <div className="touch-feedback" aria-hidden="true">
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="touch-ripple"
          style={{ left: ripple.x, top: ripple.y }}
          onAnimationEnd={() => setRipples((current) => current.filter(({ id }) => id !== ripple.id))}
        />
      ))}
    </div>
  );
}
