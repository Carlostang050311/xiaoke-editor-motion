import React from 'react';
import {C} from '../theme';

/** Hand-drawn arrow that draws itself from tail to head. */
export const Arrow: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  progress: number;
  bend?: number;
  width?: number;
  color?: string;
}> = ({x1, y1, x2, y2, progress, bend = 0, width = 8, color = C.red}) => {
  const mx = (x1 + x2) / 2 + bend;
  const my = (y1 + y2) / 2 - Math.abs(bend) * 0.25;
  const len = Math.hypot(x2 - x1, y2 - y1) * 1.06;
  const angle = Math.atan2(y2 - my, x2 - mx);
  const head = 20 + width * 0.6;

  return (
    <svg style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', overflow: 'visible', pointerEvents: 'none'}}>
      <g opacity={progress > 0 ? 1 : 0}>
        <path d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} fill="none" stroke={C.ink} strokeWidth={width + 5} strokeLinecap="round" />
        <path
          d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`}
          fill="none"
          stroke={color}
          strokeWidth={width}
          strokeLinecap="round"
          strokeDasharray={len}
          strokeDashoffset={len * (1 - progress)}
        />
        <g transform={`translate(${x2} ${y2}) rotate(${(angle * 180) / Math.PI})`} opacity={Math.max(0, progress * 1.6 - 0.6)}>
          <path d={`M${-head} ${-head * 0.62} L2 0 L${-head} ${head * 0.62} L${-head * 0.55} 0 Z`} fill={color} stroke={C.ink} strokeWidth={3.4} strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
};
