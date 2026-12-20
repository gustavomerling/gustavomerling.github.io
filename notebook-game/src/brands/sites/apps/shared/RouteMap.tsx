export interface RoutePoint {
  x: number;
  y: number;
  label: string;
}

interface RouteMapProps {
  /** Start point (pickup / restaurant). */
  from: RoutePoint;
  /** End point (dropoff / destination). */
  to: RoutePoint;
  /** Route polyline in map space (0..100). */
  route: [number, number][];
  /** 0..1 progress of the car marker along the route. */
  progress?: number;
  /** Accent color (brand core). */
  accent: string;
  /** Secondary color. */
  ink: string;
  label?: string;
  className?: string;
}

/** Stylized mini map with a route, origin/destination pins and a car marker. */
export function RouteMap({ from, to, route, progress = 0.62, accent, ink, label = 'Route map', className }: RouteMapProps) {
  const car = pointAlong(route, progress);
  const routePath = route.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');
  // A few decorative "blocks" to make it feel like a city map.
  const blocks: [number, number, number, number][] = [
    [6, 8, 18, 14],
    [28, 6, 16, 18],
    [50, 8, 14, 12],
    [70, 6, 24, 16],
    [8, 30, 14, 18],
    [28, 30, 18, 16],
    [52, 28, 20, 20],
    [78, 30, 16, 18],
    [6, 56, 20, 16],
    [32, 54, 14, 20],
    [52, 56, 18, 16],
    [76, 54, 18, 20],
    [10, 78, 18, 14],
    [34, 78, 16, 14],
    [56, 76, 16, 16],
    [78, 78, 16, 14],
  ];
  const roads = [
    'M 0 24 H 100',
    'M 0 50 H 100',
    'M 0 74 H 100',
    'M 24 0 V 100',
    'M 48 0 V 100',
    'M 74 0 V 100',
  ];

  return (
    <svg className={className ?? 'bs-gs-map'} viewBox="0 0 100 100" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
      <defs>
        <filter id="gs-pin-shadow" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="0.8" stdDeviation="0.8" floodColor="#000" floodOpacity="0.25" />
        </filter>
      </defs>
      <rect x="0" y="0" width="100" height="100" fill="#eef2e8" />
      {blocks.map((b, i) => (
        <rect key={i} x={b[0]} y={b[1]} width={b[2]} height={b[3]} rx="1.5" fill={i % 3 === 0 ? '#dde8d8' : '#e6ece2'} />
      ))}
      {roads.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#ffffff" strokeWidth={i < 3 ? 5.5 : 4.5} />
      ))}
      {roads.map((d, i) => (
        <path key={`c${i}`} d={d} fill="none" stroke="#f7f4ea" strokeWidth={i < 3 ? 4 : 3.2} />
      ))}
      {/* route */}
      <path d={routePath} fill="none" stroke={accent} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.28" />
      <path d={routePath} fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="3 2" />
      {/* origin */}
      <g transform={`translate(${from.x} ${from.y})`} filter="url(#gs-pin-shadow)">
        <circle r="3.2" fill="#ffffff" stroke={ink} strokeWidth="1.2" />
        <circle r="1.2" fill={ink} />
      </g>
      <text x={from.x + 4} y={from.y - 3} fontSize="3.2" fontWeight="700" fill={ink}>
        {from.label}
      </text>
      {/* destination */}
      <g transform={`translate(${to.x} ${to.y})`} filter="url(#gs-pin-shadow)">
        <path d="M0-5C-2.8-5-4.5-3-4.5-0.8C-4.5 2.2 0 6 0 6C0 6 4.5 2.2 4.5-0.8C4.5-3 2.8-5 0-5Z" fill={accent} />
        <circle cy="-1.2" r="1.6" fill="#fff" />
      </g>
      <text x={to.x + 4.5} y={to.y - 2} fontSize="3.2" fontWeight="700" fill={ink}>
        {to.label}
      </text>
      {/* car */}
      <g transform={`translate(${car.x} ${car.y})`}>
        <circle r="4.2" fill={ink} opacity="0.12" />
        <rect x="-3.6" y="-2" width="7.2" height="4" rx="1.2" fill={ink} />
        <rect x="-2.2" y="-1.3" width="4.4" height="2.6" rx="0.7" fill={accent} />
        <circle cx="-2.2" cy="2.2" r="0.8" fill="#444" />
        <circle cx="2.2" cy="2.2" r="0.8" fill="#444" />
      </g>
    </svg>
  );
}

function pointAlong(route: [number, number][], t: number): { x: number; y: number } {
  if (route.length === 0) return { x: 50, y: 50 };
  if (route.length === 1) return { x: route[0][0], y: route[0][1] };
  let total = 0;
  const segs: number[] = [];
  for (let i = 1; i < route.length; i++) {
    const dx = route[i][0] - route[i - 1][0];
    const dy = route[i][1] - route[i - 1][1];
    const len = Math.hypot(dx, dy);
    segs.push(len);
    total += len;
  }
  let d = Math.max(0, Math.min(1, t)) * total;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i] || i === segs.length - 1) {
      const r = segs[i] === 0 ? 0 : d / segs[i];
      const a = route[i];
      const b = route[i + 1];
      return { x: a[0] + (b[0] - a[0]) * r, y: a[1] + (b[1] - a[1]) * r };
    }
    d -= segs[i];
  }
  const last = route[route.length - 1];
  return { x: last[0], y: last[1] };
}
