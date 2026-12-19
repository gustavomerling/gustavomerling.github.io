import { useEffect, useRef } from 'react';

/**
 * Hook para mostrar indicador visual de cliques (círculo vermelho).
 * Registra listener global de mousedown e mostra efeito na posição do clique.
 * Funciona com ou sem transform: scale().
 */
export function useClickIndicator(containerRef: React.RefObject<HTMLElement | null>) {
  const indicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      if (!containerRef.current || !indicatorRef.current) return;

      // Encontrar o elemento .os-scale (se existir) ou usar containerRef
      let scaleContainer = containerRef.current.closest('.os-scale');
      let targetRect: DOMRect;
      let scale = 1;

      if (scaleContainer) {
        // Se há um .os-scale, calcular a escala e usar seu rect
        const scaleStyle = window.getComputedStyle(scaleContainer);
        const transform = scaleStyle.transform;
        const match = transform.match(/scale\(([\d.]+)\)/);
        scale = match ? parseFloat(match[1]) : 1;
        targetRect = scaleContainer.getBoundingClientRect();
      } else {
        // Caso contrário, usar o containerRef direto
        targetRect = containerRef.current.getBoundingClientRect();
      }

      // Posição relativa ao elemento escalado
      let x = e.clientX - targetRect.left;
      let y = e.clientY - targetRect.top;

      // Se há escala, descontar a transformação
      if (scaleContainer && scale !== 1) {
        x /= scale;
        y /= scale;
      }

      // Verificar se está dentro dos limites
      if (x < 0 || y < 0) return;
      const unscaledWidth = scaleContainer ? targetRect.width / scale : targetRect.width;
      const unscaledHeight = scaleContainer ? targetRect.height / scale : targetRect.height;
      if (x > unscaledWidth || y > unscaledHeight) return;

      // Posicionar o indicador (relativo ao containerRef)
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
