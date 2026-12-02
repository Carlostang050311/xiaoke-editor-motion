import React from 'react';
import {C, F} from '../theme';
import {SketchBox} from '../ui/Sketch';

/** Big hand-lettered sound effect, e.g. 唰！ */
export const SoundWord: React.FC<{
  text: string;
  size?: number;
  rotate?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({text, size = 34, rotate = -6, color = '#F4E2C6', style}) => (
  <div
    style={{
      position: 'absolute',
      fontFamily: F.hand,
      fontSize: size,
      color,
      WebkitTextStroke: `${size * 0.13}px #33251F`,
      paintOrder: 'stroke fill',
      transform: `rotate(${rotate}deg)`,
      letterSpacing: 1,
      whiteSpace: 'nowrap',
      filter: 'drop-shadow(2px 3px 0 rgba(60,40,30,0.25))',
      ...style,
    }}
  >
    {text}
  </div>
);

/** Speech bubble with a tail, used for 开工！ */
export const Bubble: React.FC<{text: string; style?: React.CSSProperties; size?: number}> = ({
  text,
  style,
  size = 17,
}) => (
  <div style={{position: 'absolute', ...style}}>
    <SketchBox
      style={{inset: 0}}
      radius={9}
      strokeWidth={2.6}
      filter="B"
      shadow={false}
      innerStyle={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: F.hand,
        fontSize: size,
        color: C.ink,
        padding: '2px 8px',
      }}
    >
      {text}
    </SketchBox>
    <div
      style={{
        position: 'absolute',
        left: 14,
        bottom: -9,
        width: 0,
        height: 0,
        borderLeft: '7px solid transparent',
        borderRight: '9px solid transparent',
        borderTop: `11px solid ${C.ink}`,
      }}
    />
    <div
      style={{
        position: 'absolute',
        left: 15.5,
        bottom: -5,
        width: 0,
        height: 0,
        borderLeft: '5px solid transparent',
        borderRight: '6px solid transparent',
        borderTop: `8px solid ${C.panel}`,
      }}
    />
  </div>
);

/** Chunky keycap, used for Ctrl+Z. */
export const KeyCap: React.FC<{label: string; style?: React.CSSProperties}> = ({label, style}) => (
  <div style={{position: 'absolute', ...style}}>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        borderRadius: 12,
        background: '#C9BCA8',
        border: `2.6px solid ${C.ink}`,
        transform: 'translate(4px, 6px)',
      }}
    />
    <div
      style={{
        position: 'absolute',
        inset: 0,
        borderRadius: 12,
        background: '#FCF7EE',
        border: `2.8px solid ${C.ink}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: F.mono,
        fontSize: 25,
        color: C.ink,
        letterSpacing: 1,
      }}
    >
      {label}
    </div>
  </div>
);

/** Rotating approval stamp 已修正 */
export const Stamp: React.FC<{text?: string; style?: React.CSSProperties; rotate?: number}> = ({
  text = '已修正',
  style,
  rotate = -12,
}) => (
  <div
    style={{
      position: 'absolute',
      border: `3.4px solid ${C.mintDeep}`,
      borderRadius: 8,
      padding: '6px 14px',
      transform: `rotate(${rotate}deg)`,
      background: 'rgba(255,255,255,0.55)',
      boxShadow: `0 0 0 1px rgba(94,183,156,0.35) inset`,
      ...style,
    }}
  >
    <div
      style={{
        fontFamily: F.hand,
        fontSize: 30,
        color: C.mintDeep,
        letterSpacing: 3,
        opacity: 0.95,
      }}
    >
      {text}
    </div>
  </div>
);

/** Little paper airplane sticker. */
export const Plane: React.FC<{style?: React.CSSProperties; size?: number}> = ({style, size = 34}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{position: 'absolute', ...style}}>
    <path d="M3 18 L36 6 L24 34 L19 23 Z" fill="#FBF3E3" stroke={C.ink} strokeWidth={2.2} strokeLinejoin="round" />
    <path d="M19 23 L24 12" stroke={C.ink} strokeWidth={1.8} fill="none" />
  </svg>
);
