import { useEffect, useRef } from 'react';

export function CursorEffect() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const supportsFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!cursor || !supportsFinePointer || prefersReducedMotion) {
      return;
    }

    document.body.classList.add('has-animated-cursor');

    const hideCursor = () => cursor.classList.remove('is-visible');
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') {
        return;
      }

      cursor.style.setProperty('--cursor-x', `${event.clientX}px`);
      cursor.style.setProperty('--cursor-y', `${event.clientY}px`);
      cursor.classList.add('is-visible');

      const target = event.target;
      const isElement = target instanceof Element;
      const isTextEntry =
        isElement && Boolean(target.closest('input, textarea, [contenteditable="true"]'));
      const isInteractive =
        isElement && Boolean(target.closest('a, button, select, summary, [role="button"]'));

      cursor.classList.toggle('is-text-entry', isTextEntry);
      cursor.classList.toggle('is-interactive', isInteractive && !isTextEntry);
    };
    const handlePointerOut = (event: PointerEvent) => {
      if (event.relatedTarget === null) {
        hideCursor();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerout', handlePointerOut);
    window.addEventListener('blur', hideCursor);

    return () => {
      document.body.classList.remove('has-animated-cursor');
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerout', handlePointerOut);
      window.removeEventListener('blur', hideCursor);
    };
  }, []);

  return (
    <div ref={cursorRef} className="cursor-effects" aria-hidden="true">
      <span className="cursor-ring" />
      <span className="cursor-dot" />
    </div>
  );
}
