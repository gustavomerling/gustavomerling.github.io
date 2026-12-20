import { useEffect, useRef } from 'react';

// Debug overlay that shows click circles on the game screen.
export function ClickDebug() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Map to store active indicators
    const indicators = new Map<number, { element: HTMLDivElement; timeout: ReturnType<typeof setTimeout> }>();
    let clickId = 0;

    const handleMouseDown = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const id = ++clickId;
      const indicator = document.createElement('div');
      
      indicator.style.position = 'fixed';
      indicator.style.left = (e.clientX - 8) + 'px';
      indicator.style.top = (e.clientY - 8) + 'px';
      indicator.style.width = '16px';
      indicator.style.height = '16px';
      indicator.style.border = '2px solid #ff3333';
      indicator.style.borderRadius = '50%';
      indicator.style.pointerEvents = 'none';
      indicator.style.zIndex = '10002';
      indicator.style.opacity = '1';
      indicator.style.transition = 'opacity 0.3s';
      
      containerRef.current.appendChild(indicator);

      // Remove after 300ms
      const timeout = setTimeout(() => {
        indicator.style.opacity = '0';
        setTimeout(() => {
          indicator.remove();
          indicators.delete(id);
        }, 300);
      }, 300);

      indicators.set(id, { element: indicator, timeout });
    };

    window.addEventListener('mousedown', handleMouseDown);
    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
      // Clear timeouts
      indicators.forEach(({ timeout }) => clearTimeout(timeout));
    };
  }, []);

  return <div ref={containerRef} />;
}
