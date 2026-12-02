import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, spring, useVideoConfig} from 'remotion';
import {C, F} from '../theme';
import {SketchBox} from '../ui/Sketch';
import {TrafficLights} from '../editor/Chrome';

const LINE = 'const 剪辑软件 = 小克,写代码';

const tokens: Array<{text: string; color: string}> = [
  {text: 'const ', color: '#8A6FC4'},
  {text: '剪辑软件', color: '#3FA79B'},
  {text: ' = ', color: '#4C4137'},
  {text: '小克', color: '#D97757'},
  {text: ',', color: '#4C4137'},
  {text: '写代码', color: '#4E9A5B'},
];

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({frame, fps, config: {damping: 13, mass: 0.6, stiffness: 110}});
  const typed = interpolate(frame, [7, 38], [0, LINE.length], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorOn = Math.floor(frame / 8) % 2 === 0 || frame < 40;

  // typing reveal across the coloured tokens
  let remaining = typed;
  const shown = tokens.map((t) => {
    const take = Math.max(0, Math.min(t.text.length, remaining));
    remaining -= take;
    return {...t, visible: t.text.slice(0, take)};
  });

  // the window flies up and away before the editor boots
  const exit = interpolate(frame, [42, 58], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const exitEase = exit * exit;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          left: 640,
          top: 300,
          width: 560,
          height: 250,
          transform: `translate(-50%, -50%) scale(${0.9 + enter * 0.1}) translateY(${-exitEase * 260}px) rotate(${-exitEase * 6}deg)`,
          opacity: 1 - exitEase,
        }}
      >
        <SketchBox style={{inset: 0}} radius={12} filter="A">
          {/* title bar */}
          <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 44, borderBottom: `2.4px solid ${C.ink}`}}>
            <TrafficLights x={16} y={15} />
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 12,
                textAlign: 'center',
                fontFamily: F.hand,
                fontSize: 13,
                color: C.inkSoft,
              }}
            >
              小克.js — 终端
            </div>
          </div>
          {/* code lines */}
          <div style={{position: 'absolute', left: 22, top: 62, fontFamily: F.mono, fontSize: 12, color: '#B3A695'}}>
            1
          </div>
          <div style={{position: 'absolute', left: 22, top: 100, fontFamily: F.mono, fontSize: 12, color: '#C7BAA8'}}>2</div>
          <div style={{position: 'absolute', left: 22, top: 138, fontFamily: F.mono, fontSize: 12, color: '#C7BAA8'}}>3</div>
          <div
            style={{
              position: 'absolute',
              left: 60,
              top: 52,
              fontFamily: F.mono,
              fontSize: 27,
              letterSpacing: 0.5,
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {shown.map((t, i) => (
              <span key={i} style={{color: t.color}}>
                {t.visible}
              </span>
            ))}
            {cursorOn ? (
              <span
                style={{
                  display: 'inline-block',
                  width: 4,
                  height: 30,
                  background: '#C0503F',
                  marginLeft: 3,
                  transform: 'translateY(2px)',
                }}
              />
            ) : null}
          </div>
        </SketchBox>
      </div>
    </AbsoluteFill>
  );
};
