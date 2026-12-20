import { useEffect, useRef, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { generateMap, MAP_H, MAP_W } from './wayfinderMapGen';
import type { WayPlace } from './wayfinderData';

interface WayfinderMapProps {
  places: WayPlace[];
  selectedId: string | null;
  palette: string[];
  /** Clicking a pin selects the place (without starting a pan). */
  onSelectPlace?: (placeId: string) => void;
}

const CENTER_X = MAP_W / 2;
const CENTER_Y = MAP_H / 2;

/** Procedural SVG map with drag-to-pan, zoom buttons and place pins. */
export function WayfinderMap({ places, selectedId, palette, onSelectPlace }: WayfinderMapProps) {
  const map = generateMap();
  const [scale, setScale] = useState(1.15);
  const [tx, setTx] = useState(CENTER_X * (1 - 1.15));
  const [ty, setTy] = useState(CENTER_Y * (1 - 1.15));
  const drag = useRef<{ x: number; y: number; tx: number; ty: number } | null>(null);

  const paper = palette[0] ?? '#E0F2FE';
  const roadCasing = palette[1] ?? '#67E8F9';
  const core = palette[2] ?? '#0EA5E9';
  const park = palette[4] ?? '#22C55E';
  const deep = palette[3] ?? '#0C4A6E';

  const zoomBy = (factor: number) => {
    const next = Math.min(3, Math.max(0.6, scale * factor));
    // Zoom around the view centre so the map does not drift away.
    setTx((v) => CENTER_X - (CENTER_X - v) * (next / scale));
    setTy((v) => CENTER_Y - (CENTER_Y - v) * (next / scale));
    setScale(next);
  };

  // Selecting a place (list/search) recentres the map on it.
  useEffect(() => {
    const place = places.find((p) => p.id === selectedId);
    if (!place) return;
    const nextScale = Math.max(scale, 1.4);
    const focused = focusTransform(place, nextScale);
    setScale(focused.scale);
    setTx(focused.tx);
    setTy(focused.ty);
    // Only when the selection changes, not on every pan/zoom.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  const onDown = (e: React.PointerEvent<SVGSVGElement>) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, tx, ty };
  };
  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!drag.current) return;
    const scaleFactor = MAP_W / (e.currentTarget.getBoundingClientRect().width || MAP_W);
    setTx(drag.current.tx + (e.clientX - drag.current.x) * scaleFactor);
    setTy(drag.current.ty + (e.clientY - drag.current.y) * scaleFactor);
  };
  const onUp = () => {
    drag.current = null;
  };

  return (
    <div className="bs-wf-mapwrap">
      <svg
        className="bs-wf-map"
        viewBox={`0 0 ${MAP_W} ${MAP_H}`}
        role="img"
        aria-label="Procedural city map"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
      >
        <rect x="0" y="0" width={MAP_W} height={MAP_H} fill={paper} />
        <g transform={`translate(${tx} ${ty}) scale(${scale})`}>
          {/* River */}
          <path d={map.river} fill="none" stroke={roadCasing} strokeWidth="16" strokeLinecap="round" opacity="0.65" />
          {/* Parks */}
          {map.parks.map((parkRect, i) => (
            <rect
              key={i}
              x={parkRect.x}
              y={parkRect.y}
              width={parkRect.w}
              height={parkRect.h}
              rx={parkRect.r}
              fill={park}
              opacity="0.35"
            />
          ))}
          {/* Street casings, then surfaces */}
          {[...map.roads, ...map.avenues].map((d, i) => (
            <path key={`c${i}`} d={d} fill="none" stroke={roadCasing} strokeWidth={i >= map.roads.length ? 15 : 10} strokeLinejoin="round" opacity="0.8" />
          ))}
          {[...map.roads, ...map.avenues].map((d, i) => (
            <path key={`s${i}`} d={d} fill="none" stroke="#ffffff" strokeWidth={i >= map.roads.length ? 11 : 7} strokeLinejoin="round" />
          ))}
          {/* Place pins */}
          {places.map((place) => {
            const active = place.id === selectedId;
            return (
              <g
                key={place.id}
                className="bs-wf-pin"
                transform={`translate(${place.x} ${place.y})`}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => onSelectPlace?.(place.id)}
              >
                <circle r="19" fill="transparent" />
                <circle r={active ? 13 : 9} fill={core} stroke="#ffffff" strokeWidth="3" />
                <circle r={active ? 5 : 3.5} fill="#ffffff" />
                {active && (
                  <>
                    <circle r="20" fill="none" stroke={core} strokeWidth="2" opacity="0.55" />
                    <text y="-26" textAnchor="middle" fontSize="15" fontWeight="700" fill={deep}>
                      {place.name}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </g>
      </svg>
      <div className="bs-wf-zoom">
        <button type="button" onClick={() => zoomBy(1.25)} aria-label="Zoom in">
          <Plus size={16} aria-hidden />
        </button>
        <button type="button" onClick={() => zoomBy(0.8)} aria-label="Zoom out">
          <Minus size={16} aria-hidden />
        </button>
      </div>
      {(() => {
        const place = places.find((p) => p.id === selectedId);
        return place ? (
          <div className="bs-wf-placecard">
            <strong>{place.name}</strong>
            <span>{place.detail}</span>
          </div>
        ) : null;
      })()}
    </div>
  );
}

function focusTransform(place: { x: number; y: number }, scale: number) {
  return { tx: CENTER_X - place.x * scale, ty: CENTER_Y - place.y * scale, scale };
}
