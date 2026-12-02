import React from 'react';
import {C, rnd} from '../theme';

const INK = C.ink;

/* ------------------------------------------------------------------ 小克 */
export const Mascot: React.FC<{
  width?: number;
  pose?: 'stand' | 'walk' | 'cheer' | 'carry' | 'cool';
  sunnies?: boolean;
  style?: React.CSSProperties;
}> = ({width = 90, pose = 'stand', sunnies = false, style}) => {
  const armL = pose === 'cheer' ? -34 : pose === 'walk' ? -16 : -6;
  const armR = pose === 'cheer' ? 34 : pose === 'walk' ? 14 : 6;
  return (
    <svg width={width} height={width * 1.08} viewBox="0 0 120 130" style={style}>
      <g stroke={INK} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round">
        {/* legs */}
        <path d="M38 96 L38 108" />
        <path d="M82 96 L82 108" />
        {/* shoes */}
        <path d="M24 112 q14 -8 28 0 q-2 8 -14 8 q-12 0 -14 -8 z" fill="#FBF7EF" />
        <path d="M68 112 q14 -8 28 0 q-2 8 -14 8 q-12 0 -14 -8 z" fill="#FBF7EF" />
        {/* arms */}
        <g style={{transform: `rotate(${armL}deg)`, transformOrigin: '24px 58px'}}>
          <rect x={2} y={54} width={24} height={11} rx={5} fill={C.red} />
        </g>
        <g style={{transform: `rotate(${armR}deg)`, transformOrigin: '96px 58px'}}>
          <rect x={94} y={54} width={24} height={11} rx={5} fill={C.red} />
        </g>
        {/* body */}
        <rect x={22} y={22} width={76} height={78} rx={9} fill={C.red} />
        <path d="M22 92 q38 10 76 0" fill="none" opacity={0.25} />
        {sunnies ? (
          <g fill={INK} stroke="none">
            <rect x={34} y={42} width={24} height={11} rx={3} />
            <rect x={64} y={42} width={24} height={11} rx={3} />
          </g>
        ) : (
          <g fill={INK} stroke="none">
            <rect x={44} y={44} width={6} height={18} rx={3} />
            <rect x={70} y={44} width={6} height={18} rx={3} />
          </g>
        )}
        {sunnies ? (
          <g fill="none" stroke={C.panel} strokeWidth={2} opacity={0.6}>
            <path d="M36 44 l8 6" />
            <path d="M66 44 l8 6" />
          </g>
        ) : null}
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------------ 柴犬 */
export const Shiba: React.FC<{width?: number; style?: React.CSSProperties}> = ({width = 110, style}) => (
  <svg width={width} height={width} viewBox="0 0 120 120" style={style}>
    <g stroke={INK} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round">
      {/* ears */}
      <path d="M28 34 L30 12 L48 26 Z" fill="#D98A55" />
      <path d="M92 34 L90 12 L72 26 Z" fill="#D98A55" />
      {/* head */}
      <path d="M20 58 q0 -32 40 -32 q40 0 40 32 q0 34 -40 34 q-40 0 -40 -34 z" fill="#E09A63" />
      {/* muzzle */}
      <path d="M38 66 q0 -16 22 -16 q22 0 22 16 q0 20 -22 20 q-22 0 -22 -20 z" fill="#FBF4E7" stroke="none" />
      {/* eyes */}
      <g stroke="none" fill={INK}>
        <ellipse cx={42} cy={56} rx={4} ry={5} />
        <ellipse cx={78} cy={56} rx={4} ry={5} />
      </g>
      {/* nose + mouth */}
      <path d="M54 72 q6 -5 12 0 q-3 6 -6 6 q-3 0 -6 -6 z" fill={INK} />
      <path d="M60 78 q0 6 -6 7 M60 78 q0 6 6 7" fill="none" strokeWidth={2.2} />
      {/* blush */}
      <g stroke="none" fill="#EFB0AE" opacity={0.75}>
        <ellipse cx={32} cy={68} rx={6} ry={3.4} />
        <ellipse cx={88} cy={68} rx={6} ry={3.4} />
      </g>
      {/* bow */}
      <path d="M86 24 l10 -8 l0 16 z" fill={C.pink} strokeWidth={2.4} />
    </g>
  </svg>
);

/* ------------------------------------------------------------------ 拉面 */
export const Ramen: React.FC<{width?: number; style?: React.CSSProperties}> = ({width = 120, style}) => (
  <svg width={width} height={width} viewBox="0 0 120 120" style={style}>
    <g stroke={INK} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round">
      <path d="M14 58 h92 q-6 40 -46 40 q-40 0 -46 -40 z" fill="#FBF4E7" />
      <path d="M14 58 h92" />
      <path d="M18 70 q42 8 84 0" fill="none" stroke={C.redDeep} strokeWidth={5} opacity={0.85} />
      <path d="M24 84 q36 6 72 0" fill="none" stroke={C.redDeep} strokeWidth={4} opacity={0.7} />
      {/* noodles */}
      <path d="M40 58 q4 -14 10 -2 q4 -14 10 -2 q4 -14 10 -2 q4 -14 10 -2" fill="none" stroke={C.yellowDeep} strokeWidth={3.4} />
      {/* egg */}
      <circle cx={44} cy={54} r={9} fill="#FBF4E7" />
      <circle cx={44} cy={54} r={4} fill={C.yellowDeep} stroke="none" />
      {/* chopsticks */}
      <path d="M56 24 L96 42" strokeWidth={4} />
      <path d="M62 20 L100 36" strokeWidth={4} />
      {/* steam */}
      <path d="M48 16 q-6 -8 0 -14" fill="none" strokeWidth={2.6} opacity={0.6} />
      <path d="M62 12 q-6 -8 0 -14" fill="none" strokeWidth={2.6} opacity={0.5} />
    </g>
  </svg>
);

/* ------------------------------------------------------------------ 夜城 */
export const NightCity: React.FC<{width?: number; height?: number; style?: React.CSSProperties}> = ({
  width = 200,
  height = 300,
  style,
}) => {
  const buildings = [
    {x: 8, w: 26, h: 96},
    {x: 38, w: 18, h: 132},
    {x: 60, w: 30, h: 78},
    {x: 94, w: 22, h: 150},
    {x: 120, w: 26, h: 104},
    {x: 150, w: 18, h: 126},
    {x: 172, w: 24, h: 88},
  ];
  return (
    <svg width={width} height={height} viewBox="0 0 200 300" style={style} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E2750" />
          <stop offset="55%" stopColor="#2C3A6E" />
          <stop offset="100%" stopColor="#3E4C86" />
        </linearGradient>
      </defs>
      <rect width={200} height={300} fill="url(#sky)" />
      {Array.from({length: 26}).map((_, i) => (
        <circle
          key={i}
          cx={rnd(i + 1) * 200}
          cy={rnd(i + 77) * 150}
          r={rnd(i + 33) * 1.6 + 0.5}
          fill="#F7F2DF"
          opacity={0.5 + rnd(i + 5) * 0.5}
        />
      ))}
      <path d="M126 44 a20 20 0 1 0 12 34 a16 16 0 1 1 -12 -34 z" fill={C.yellow} stroke={INK} strokeWidth={2.4} />
      <g stroke={INK} strokeWidth={2.4}>
        {buildings.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={300 - b.h} width={b.w} height={b.h} fill="#26315F" />
            {Array.from({length: Math.floor(b.h / 18)}).map((_, r) =>
              Array.from({length: Math.floor(b.w / 10)}).map((__, c) =>
                rnd(i * 13 + r * 5 + c) > 0.45 ? (
                  <rect
                    key={`${r}-${c}`}
                    x={b.x + 3 + c * 10}
                    y={300 - b.h + 6 + r * 18}
                    width={5}
                    height={7}
                    fill={C.yellow}
                    stroke="none"
                    opacity={0.85}
                  />
                ) : null,
              ),
            )}
          </g>
        ))}
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------------ 迪斯科球 */
export const DiscoBall: React.FC<{size?: number; style?: React.CSSProperties}> = ({size = 70, style}) => (
  <svg width={size} height={size * 1.25} viewBox="0 0 60 75" style={style}>
    <g stroke={INK} strokeWidth={2.6}>
      <path d="M30 0 v10" />
      <circle cx={30} cy={38} r={24} fill="#DCE3F2" />
      <path d="M6 38 h48 M8 28 h44 M8 48 h44 M30 14 v48" strokeWidth={1.6} opacity={0.75} />
      <path d="M14 22 q10 8 0 30" fill="none" strokeWidth={1.6} opacity={0.6} />
      <circle cx={22} cy={30} r={5} fill={C.pink} stroke="none" opacity={0.9} />
      <rect x={26} y={7} width={8} height={5} rx={2} fill={C.ink} />
    </g>
  </svg>
);

/* ------------------------------------------------------------------ 闪烁星 */
export const Sparkle: React.FC<{size?: number; color?: string; style?: React.CSSProperties}> = ({
  size = 16,
  color = '#FFF3C4',
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={style}>
    <path d="M12 0 q2 9 12 12 q-10 3 -12 12 q-2 -9 -12 -12 q10 -3 12 -12 z" fill={color} />
  </svg>
);
