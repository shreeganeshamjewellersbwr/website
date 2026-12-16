import React, { useId } from 'react';

/*
 * Hand-drawn silver pieces for the collections, in the logo's polished-chrome look.
 * Each drawing is pure SVG, so it stays sharp on every screen.
 */

/* the shared polished-silver gradients, given ids unique to one drawing */
function Chrome({ id }) {
  return (
    <defs>
      <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.28" stopColor="#dfe3ec" />
        <stop offset="0.52" stopColor="#8f97ad" />
        <stop offset="0.74" stopColor="#f1f3f8" />
        <stop offset="1" stopColor="#a4abbe" />
      </linearGradient>
      <linearGradient id={`${id}-h`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#9aa2b6" />
        <stop offset="0.35" stopColor="#ffffff" />
        <stop offset="0.6" stopColor="#c7cdd9" />
        <stop offset="1" stopColor="#7c849b" />
      </linearGradient>
      <radialGradient id={`${id}-shadow`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#000" stopOpacity="0.55" />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#8fb0ff" stopOpacity="0.35" />
        <stop offset="1" stopColor="#8fb0ff" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

const useArtId = () => 'a' + useId().replace(/[^a-zA-Z0-9]/g, '');

function Sparkle({ x, y, s = 1, o = 0.9 }) {
  return (
    <path
      d={`M${x} ${y - 9 * s} C${x + 1 * s} ${y - 2 * s} ${x + 2 * s} ${y - 1 * s} ${x + 9 * s} ${y} C${x + 2 * s} ${y + 1 * s} ${x + 1 * s} ${y + 2 * s} ${x} ${y + 9 * s} C${x - 1 * s} ${y + 2 * s} ${x - 2 * s} ${y + 1 * s} ${x - 9 * s} ${y} C${x - 2 * s} ${y - 1 * s} ${x - 1 * s} ${y - 2 * s} ${x} ${y - 9 * s}Z`}
      fill="#fff"
      opacity={o}
    />
  );
}

/* ── Payal: a chain anklet in perspective, with ghungroo bells along the front ── */
export function PayalArt({ className = '' }) {
  const id = useArtId();
  const cx = 200, cy = 118, rx = 150, ry = 62;
  const N = 64;
  const links = Array.from({ length: N }, (_, i) => {
    const t = (i / N) * Math.PI * 2;
    const x = cx + rx * Math.cos(t);
    const y = cy + ry * Math.sin(t);
    const ang = (Math.atan2(ry * Math.cos(t), -rx * Math.sin(t)) * 180) / Math.PI;
    return { x, y, ang, front: Math.sin(t) > -0.05, i };
  });
  const bells = links.filter((l) => l.front && Math.sin((l.i / N) * Math.PI * 2) > 0.25 && l.i % 4 === 0);
  const link = (l) => (
    <ellipse
      key={l.i}
      cx={l.x}
      cy={l.y}
      rx="8"
      ry={l.i % 2 ? 3.2 : 4.6}
      transform={`rotate(${l.ang} ${l.x} ${l.y})`}
      fill="none"
      stroke={`url(#${id}-h)`}
      strokeWidth={l.i % 2 ? 2.8 : 3.2}
    />
  );
  return (
    <svg viewBox="0 0 400 270" className={className} aria-hidden="true">
      <Chrome id={id} />
      <ellipse cx="200" cy="246" rx="150" ry="14" fill={`url(#${id}-shadow)`} />
      <ellipse cx="200" cy="120" rx="170" ry="90" fill={`url(#${id}-glow)`} />
      <g opacity="0.45">{links.filter((l) => !l.front).map(link)}</g>
      {bells.map((b) => (
        <g key={`b${b.i}`}>
          <line x1={b.x} y1={b.y + 3} x2={b.x} y2={b.y + 20} stroke="#d9dee8" strokeWidth="1.8" />
          <circle cx={b.x} cy={b.y + 28} r="8.5" fill={`url(#${id}-s)`} />
          <path d={`M${b.x - 5} ${b.y + 31} Q${b.x} ${b.y + 34} ${b.x + 5} ${b.y + 31}`} stroke="#5d6479" strokeWidth="1.4" fill="none" />
          <circle cx={b.x - 2.6} cy={b.y + 25} r="2" fill="#fff" opacity="0.85" />
        </g>
      ))}
      <g>{links.filter((l) => l.front).map(link)}</g>
      {/* clasp */}
      <circle cx={cx + rx} cy={cy} r="7" fill="none" stroke={`url(#${id}-s)`} strokeWidth="3" />
      <Sparkle x={112} y={150} s={0.9} />
      <Sparkle x={300} y={164} s={0.7} o={0.8} />
      <Sparkle x={70} y={62} s={0.5} o={0.6} />
    </svg>
  );
}

/* ── Kada: a heavy bangle with an engraved band ── */
export function KadaArt({ className = '' }) {
  const id = useArtId();
  const cx = 160, cy = 132;
  const dots = Array.from({ length: 36 }, (_, i) => {
    const t = (i / 36) * Math.PI * 2;
    return { x: cx + 104 * Math.cos(t), y: cy + 44 * Math.sin(t), front: Math.sin(t) > 0, i };
  });
  return (
    <svg viewBox="0 0 320 260" className={className} aria-hidden="true">
      <Chrome id={id} />
      <ellipse cx="160" cy="232" rx="120" ry="12" fill={`url(#${id}-shadow)`} />
      <ellipse cx="160" cy="130" rx="150" ry="95" fill={`url(#${id}-glow)`} />
      {/* the band: outer wall, then the top face as a ring */}
      <path d={`M${cx - 128} ${cy} v26 a128 54 0 0 0 256 0 v-26 a128 54 0 0 1 -256 0 Z`} fill={`url(#${id}-s)`} />
      <path
        d={`M${cx - 128} ${cy} a128 54 0 1 0 256 0 a128 54 0 1 0 -256 0 Z M${cx - 82} ${cy - 2} a82 32 0 1 1 164 0 a82 32 0 1 1 -164 0 Z`}
        fill={`url(#${id}-h)`}
        fillRule="evenodd"
      />
      {/* the inner wall seen through the opening */}
      <path d={`M${cx - 82} ${cy - 2} a82 32 0 0 1 164 0 v14 a82 32 0 0 0 -164 0 z`} fill="#4b5269" opacity="0.65" />
      {/* engraving on the top face */}
      {dots.map((d) => (
        <circle key={d.i} cx={d.x} cy={d.y} r={d.front ? 2.6 : 2} fill="#6c7389" opacity={d.front ? 0.9 : 0.6} />
      ))}
      <path d={`M${cx - 120} ${cy + 18} a120 50 0 0 0 240 0`} fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="2" />
      <path d={`M${cx - 120} ${cy + 30} a120 50 0 0 0 240 0`} fill="none" stroke="#6c7389" strokeOpacity="0.8" strokeWidth="1.2" strokeDasharray="2 5" />
      <path d={`M${cx - 96} ${cy - 30} a120 50 0 0 1 120 -20`} fill="none" stroke="#fff" strokeOpacity="0.9" strokeWidth="3" strokeLinecap="round" />
      <Sparkle x={70} y={110} s={0.8} />
      <Sparkle x={262} y={176} s={0.6} o={0.7} />
    </svg>
  );
}

/* ── Silver coins: a standing coin in front of a small stack ── */
export function CoinsArt({ className = '' }) {
  const id = useArtId();
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg viewBox="0 0 320 260" className={className} aria-hidden="true">
      <Chrome id={id} />
      <ellipse cx="170" cy="234" rx="125" ry="12" fill={`url(#${id}-shadow)`} />
      <ellipse cx="160" cy="130" rx="150" ry="100" fill={`url(#${id}-glow)`} />
      {/* stack */}
      {[0, 1, 2, 3].map((k) => (
        <g key={k} transform={`translate(0 ${-k * 13})`}>
          <path d="M196 214 v10 a46 14 0 0 0 92 0 v-10" fill={`url(#${id}-s)`} />
          <ellipse cx="242" cy="214" rx="46" ry="14" fill={`url(#${id}-h)`} stroke="#8a92a8" strokeWidth="0.8" />
        </g>
      ))}
      {/* standing coin */}
      <circle cx="140" cy="128" r="92" fill={`url(#${id}-s)`} />
      <circle cx="140" cy="128" r="84" fill={`url(#${id}-h)`} />
      <circle cx="140" cy="128" r="76" fill="none" stroke="#7b8399" strokeWidth="1.2" strokeDasharray="1.5 3.5" />
      <path id={`${id}-arc`} d="M 82 128 A 58 58 0 0 1 198 128" fill="none" />
      <text fill="#5d6479" fontFamily="Cinzel, serif" fontSize="13" letterSpacing="3">
        <textPath href={`#${id}-arc`} startOffset="50%" textAnchor="middle">
          999 FINE SILVER
        </textPath>
      </text>
      {/* lotus */}
      <g transform="translate(140 140)">
        {petals.map((a) => (
          <path key={a} d="M0 0 C 10 -10 10 -26 0 -34 C -10 -26 -10 -10 0 0 Z" transform={`rotate(${a})`} fill="#ffffff" fillOpacity="0.55" stroke="#6c7389" strokeWidth="1" />
        ))}
        <circle r="6" fill="#6c7389" />
      </g>
      <text x="140" y="198" textAnchor="middle" fill="#5d6479" fontFamily="Cinzel, serif" fontSize="12" letterSpacing="2">
        10 G
      </text>
      <path d="M78 82 A 80 80 0 0 1 160 46" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
      <Sparkle x={64} y={70} s={0.9} />
      <Sparkle x={288} y={110} s={0.6} o={0.7} />
    </svg>
  );
}

/* ── Pooja thali with a lit diya, a small kalash and a ghanti ── */
export function ThaliArt({ className = '' }) {
  const id = useArtId();
  const beads = Array.from({ length: 44 }, (_, i) => {
    const t = (i / 44) * Math.PI * 2;
    return { x: 180 + 150 * Math.cos(t), y: 176 + 44 * Math.sin(t), i };
  });
  return (
    <svg viewBox="0 0 360 260" className={className} aria-hidden="true">
      <Chrome id={id} />
      <defs>
        <radialGradient id={`${id}-flame`} cx="0.5" cy="0.65" r="0.6">
          <stop offset="0" stopColor="#fff7d6" />
          <stop offset="0.45" stopColor="#ffd36b" />
          <stop offset="1" stopColor="#ff8a2a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="180" cy="236" rx="160" ry="14" fill={`url(#${id}-shadow)`} />
      <ellipse cx="180" cy="140" rx="175" ry="110" fill={`url(#${id}-glow)`} />
      {/* plate */}
      <path d="M22 176 v8 a158 48 0 0 0 316 0 v-8" fill={`url(#${id}-s)`} />
      <ellipse cx="180" cy="176" rx="158" ry="48" fill={`url(#${id}-h)`} />
      <ellipse cx="180" cy="178" rx="126" ry="35" fill="#c9cfdb" stroke="#8a92a8" strokeWidth="1" />
      {beads.map((b) => (
        <circle key={b.i} cx={b.x} cy={b.y} r="2.4" fill="#ffffff" opacity="0.9" />
      ))}
      {/* kalash */}
      <g transform="translate(96 108)">
        <path d="M-22 34 C -34 20 -30 -2 -12 -8 L -10 -16 L 10 -16 L 12 -8 C 30 -2 34 20 22 34 Z" fill={`url(#${id}-s)`} />
        <rect x="-14" y="-22" width="28" height="7" rx="3" fill={`url(#${id}-h)`} />
        <path d="M-26 14 C -10 20 10 20 26 14" stroke="#6c7389" strokeWidth="1.2" fill="none" />
        <ellipse cx="0" cy="-26" rx="11" ry="4" fill={`url(#${id}-s)`} />
        <circle cx="0" cy="-32" r="4.5" fill={`url(#${id}-h)`} />
      </g>
      {/* diya */}
      <g transform="translate(196 150)">
        <ellipse cx="0" cy="-44" rx="16" ry="26" fill={`url(#${id}-flame)`} />
        <path d="M0 -60 C 7 -46 8 -38 0 -30 C -8 -38 -7 -46 0 -60 Z" fill="#ffe7a3" />
        <path d="M0 -50 C 3 -43 3 -38 0 -34 C -3 -38 -3 -43 0 -50 Z" fill="#fff" />
        <path d="M-40 -18 C -30 4 30 4 44 -20 C 30 -14 -26 -12 -40 -18 Z" fill={`url(#${id}-s)`} />
        <path d="M-40 -18 C -26 -12 30 -14 44 -20 C 52 -24 40 -30 34 -24 C 10 -26 -20 -26 -40 -18 Z" fill={`url(#${id}-h)`} />
        <rect x="-3" y="-32" width="6" height="12" rx="2" fill="#e9edf4" />
      </g>
      {/* ghanti */}
      <g transform="translate(276 150)">
        <rect x="-3" y="-52" width="6" height="22" rx="3" fill={`url(#${id}-h)`} />
        <circle cx="0" cy="-56" r="6" fill={`url(#${id}-s)`} />
        <path d="M-18 6 C -18 -20 -10 -30 0 -30 C 10 -30 18 -20 18 6 Z" fill={`url(#${id}-s)`} />
        <ellipse cx="0" cy="6" rx="20" ry="5" fill={`url(#${id}-h)`} />
        <circle cx="0" cy="12" r="3.5" fill="#8a92a8" />
      </g>
      <Sparkle x={40} y={100} s={0.8} />
      <Sparkle x={330} y={92} s={0.6} o={0.7} />
    </svg>
  );
}

/* ── A gold foil frame with the SGJ Ganesh inside ── */
export function FrameArt({ className = '' }) {
  const id = useArtId();
  return (
    <svg viewBox="0 0 300 300" className={className} aria-hidden="true">
      <Chrome id={id} />
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff4cf" />
          <stop offset="0.3" stopColor="#e7c46e" />
          <stop offset="0.55" stopColor="#a87d2a" />
          <stop offset="0.8" stopColor="#f3dc93" />
          <stop offset="1" stopColor="#b88b34" />
        </linearGradient>
      </defs>
      <ellipse cx="150" cy="282" rx="105" ry="10" fill={`url(#${id}-shadow)`} />
      <ellipse cx="150" cy="140" rx="140" ry="140" fill={`url(#${id}-glow)`} />
      {/* arch frame */}
      <path d="M58 268 V112 C58 52 98 22 150 22 C202 22 242 52 242 112 V268 Z" fill={`url(#${id}-g)`} />
      <path d="M74 252 V116 C74 66 106 40 150 40 C194 40 226 66 226 116 V252 Z" fill="#1a1a44" />
      <path d="M74 252 V116 C74 66 106 40 150 40 C194 40 226 66 226 116 V252 Z" fill="none" stroke="#fff4cf" strokeOpacity="0.6" strokeWidth="1.5" />
      {Array.from({ length: 13 }, (_, i) => (
        <circle key={i} cx={66} cy={120 + i * 11} r="2.2" fill="#fff4cf" opacity="0.8" />
      ))}
      {Array.from({ length: 13 }, (_, i) => (
        <circle key={`r${i}`} cx={234} cy={120 + i * 11} r="2.2" fill="#fff4cf" opacity="0.8" />
      ))}
      <path d="M118 22 C130 4 170 4 182 22" fill="none" stroke={`url(#${id}-g)`} strokeWidth="5" strokeLinecap="round" />
      <circle cx="150" cy="8" r="6" fill={`url(#${id}-g)`} />
      <image href="/brand/sgj-mark.png" x="88" y="84" width="124" height="114" preserveAspectRatio="xMidYMid meet" />
      <rect x="96" y="214" width="108" height="20" rx="10" fill={`url(#${id}-g)`} opacity="0.9" />
      <text x="150" y="228" textAnchor="middle" fontFamily="Cinzel, serif" fontSize="10" letterSpacing="2.5" fill="#3b2a07">
        SHUBH LABH
      </text>
      <Sparkle x={250} y={60} s={0.8} />
      <Sparkle x={44} y={200} s={0.6} o={0.7} />
    </svg>
  );
}

/* ── the hero's slowly turning halo of fine silver rings ── */
export function Halo({ className = '' }) {
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
  return (
    <svg viewBox="0 0 600 600" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="halo-core" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#5b8cff" stopOpacity="0.32" />
          <stop offset="0.55" stopColor="#5b8cff" stopOpacity="0.08" />
          <stop offset="1" stopColor="#5b8cff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="halo-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.75" />
          <stop offset="0.5" stopColor="#b8bfcf" stopOpacity="0.15" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <circle cx="300" cy="300" r="300" fill="url(#halo-core)" />
      <g className="halo-spin">
        <circle cx="300" cy="300" r="268" fill="none" stroke="url(#halo-line)" strokeWidth="1" />
        {ticks.map((a) => (
          <line key={a} x1="300" y1="38" x2="300" y2={a % 30 === 0 ? 52 : 44} stroke="#d9dee8" strokeOpacity={a % 30 === 0 ? 0.7 : 0.3} strokeWidth="1" transform={`rotate(${a} 300 300)`} />
        ))}
      </g>
      <g className="halo-spin-rev">
        <circle cx="300" cy="300" r="236" fill="none" stroke="url(#halo-line)" strokeWidth="0.8" strokeDasharray="2 10" />
        {[0, 90, 180, 270].map((a) => (
          <path key={a} d="M300 58 l5 6 -5 6 -5 -6z" fill="#e4e8f0" transform={`rotate(${a + 45} 300 300)`} opacity="0.8" />
        ))}
      </g>
      <circle cx="300" cy="300" r="204" fill="none" stroke="url(#halo-line)" strokeWidth="0.6" />
    </svg>
  );
}

