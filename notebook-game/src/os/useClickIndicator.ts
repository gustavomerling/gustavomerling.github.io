import { useEffect, useRef } from 'react';

//
// Hook to show a visual click indicator (red circle).
// Registers a global mousedown listener and shows the effect at the click position.
// Works with or without transform: scale().
//
export function useClickIndicator(containerRef: React.RefObject<HTMLElement | null>) {
  const indicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      if (!containerRef.current || !indicatorRef.current) return;

      // Find the .os-scale element (if any) or use containerRef
      let scaleContainer = containerRef.current.closest('.os-scale');
      let targetRect: DOMRect;
      let scale = 1;

      if (scaleContainer) {
        // If there is a .os-scale, compute the scale and use its rect
        const scaleStyle = window.getComputedStyle(scaleContainer);
        const transform = scaleStyle.transform;
        const match = transform.match(/scale\(([\d.]+)\)/);
        scale = match ? parseFloat(match[1]) : 1;
        targetRect = scaleContainer.getBoundingClientRect();
      } else {
        // Otherwise, use containerRef directly
        targetRect = containerRef.current.getBoundingClientRect();
      }

      // Position relative to the scaled element
      let x = e.clientX - targetRect.left;
      let y = e.clientY - targetRect.top;

      // If scaled, subtract the transformation
      if (scaleContainer && scale !== 1) {
        x /= scale;
        y /= scale;
      }

      // Check if inside the bounds
      if (x < 0 || y < 0) return;
      const unscaledWidth = scaleContainer ? targetRect.width / scale : targetRect.width;
      const unscaledHeight = scaleContainer ? targetRect.height / scale : targetRect.height;
      if (x > unscaledWidth || y > unscaledHeight) return;

      // Position the indicator (relative to containerRef)
      indicatorRef.current.style.position = 'absolute';
      indicatorRef.current.style.left = (x - 10) + 'px';
      indicatorRef.current.style.top = (y - 10) + 'px';
      indicatorRef.current.classList.add('active');

      setTimeout(() => {
        indicatorRef.current?.classList.remove('active');
      }, 300);
    };

    window.addEventListener('mousedown', handleMouseDown);
    return () => window.removeEventListener('mousedown', handleMouseDown);
  }, [containerRef]);

  return indicatorRef;
}
