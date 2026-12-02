import React from 'react';
import {C} from '../theme';

/** Global SVG filters that give every border a hand-drawn wobble. */
export const SketchDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <defs>
      <filter id="wobbleA" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves={3} seed={11} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={1.9} xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="wobbleB" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.041" numOctaves={2} seed={4} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={2.6} xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="wobbleC" x="-12%" y="-12%" width="124%" height="124%">
        <feTurbulence type="fractalNoise" baseFrequency="0.019" numOctaves={3} seed={23} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={3.4} xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="paperGrain">
        <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves={3} seed={5} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
    </defs>
  </svg>
);

type SketchBoxProps = {
  children?: React.ReactNode;
  style?: React.CSSProperties;
  innerStyle?: React.CSSProperties;
  fill?: string;
  stroke?: string;
  radius?: number;
  strokeWidth?: number;
  filter?: 'A' | 'B' | 'C';
  shadow?: boolean;
  doubleStroke?: boolean;
};

/**
 * A rounded panel whose outline looks like it was drawn twice with a felt pen.
 * Only the outline layers carry the displacement filter, so text stays crisp.
 */
export const SketchBox: React.FC<SketchBoxProps> = ({
  children,
  style,
  innerStyle,
  fill = C.panel,
  stroke = C.ink,
  radius = 14,
  strokeWidth = 3,
  filter = 'A',
  shadow = true,
  doubleStroke = true,
}) => {
  return (
    <div style={{position: 'absolute', ...style}}>
      {shadow ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(84, 62, 44, 0.16)',
            borderRadius: radius,
            transform: 'translate(3px, 5px)',
            filter: 'blur(2.5px)',
          }}
        />
      ) : null}
      <div style={{position: 'absolute', inset: 0, background: fill, borderRadius: radius}} />

      {/* two passes of the pen */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          border: `${strokeWidth}px solid ${stroke}`,
          borderRadius: radius,
          filter: `url(#wobble${filter})`,
        }}
      />
      {doubleStroke ? (
        <div
          style={{
            position: 'absolute',
            inset: 1.5,
            border: `${Math.max(1, strokeWidth * 0.5)}px solid ${stroke}`,
            borderRadius: radius + 1,
            opacity: 0.5,
            transform: 'rotate(-0.12deg)',
            filter: `url(#wobble${filter})`,
          }}
        />
      ) : null}

      <div style={{position: 'absolute', inset: 0, ...innerStyle}}>{children}</div>
    </div>
  );
};
