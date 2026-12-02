import React from 'react';
import {C, F, rnd} from '../theme';
import {SketchBox} from '../ui/Sketch';
import {Mascot, NightCity, Ramen, Shiba} from '../art/Art';

const TRACK_LEFT = 64;
const PX_PER_SEC = 68.5;

type ClipDef = {
  label: string;
  dur: number;
  art: 'city' | 'ramen' | 'ramen2' | 'shiba' | 'disco';
};

const CLIPS: ClipDef[] = [
  {label: '夜景.mp4', dur: 2.4, art: 'city'},
  {label: '拉面.mp4', dur: 1.9, art: 'ramen'},
  {label: '拉面.mp4', dur: 1.6, art: 'ramen2'},
  {label: '柴犬.mov', dur: 2.0, art: 'shiba'},
  {label: '小克猫猫.mp4', dur: 2.8, art: 'disco'},
];

const startOf = (i: number) => CLIPS.slice(0, i).reduce((a, c) => a + c.dur, 0);

const Waveform: React.FC<{width: number; height: number; seed?: number}> = ({width, height, seed = 1}) => {
  const bars = Math.floor(width / 3.1);
  return (
    <svg width={width} height={height} style={{position: 'absolute', inset: 0}}>
      {Array.from({length: bars}).map((_, i) => {
        const h = 4 + rnd(i * 3 + seed) * (height - 6);
        return (
          <rect
            key={i}
            x={i * 3.1 + 1}
            y={(height - h) / 2}
            width={1.6}
            height={h}
            rx={0.8}
            fill={C.purpleDeep}
            opacity={0.5 + rnd(i + 40) * 0.45}
          />
        );
      })}
    </svg>
  );
};

const ClipThumb: React.FC<{art: ClipDef['art']; w: number; h: number}> = ({art, w, h}) => {
  if (art === 'city') return <NightCity width={w} height={h} />;
  if (art === 'ramen' || art === 'ramen2')
    return (
      <div style={{width: w, height: h, background: '#FBEBC8', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Ramen width={h * 0.72} />
      </div>
    );
  if (art === 'shiba')
    return (
      <div
        style={{
          width: w,
          height: h,
          background: '#CFEFE2',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2,
        }}
      >
        {[0, 1, 2].map((i) => (
          <Shiba key={i} width={h * 0.62} />
        ))}
      </div>
    );
  return (
    <div
      style={{
        width: w,
        height: h,
        background: 'linear-gradient(180deg,#9A86D9,#7C6BC0)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
      }}
    >
      {[0, 1, 2].map((i) => (
        <Mascot key={i} width={h * 0.55} />
      ))}
    </div>
  );
};

export const Timeline: React.FC<{
  clipProgress: (i: number) => number;
  audioProgress: number;
  playhead: number; // seconds
  beatsProgress: number;
  dropBounce?: (i: number) => number;
}> = ({clipProgress, audioProgress, playhead, beatsProgress, dropBounce}) => {
  const totalSeconds = 15.4;
  const rulerTicks = Array.from({length: 8}).map((_, i) => i * 2);

  return (
    <SketchBox style={{left: 34, top: 452, width: 1212, height: 242}} radius={13}>
      {/* ruler */}
      <div style={{position: 'absolute', left: TRACK_LEFT, top: 12, width: totalSeconds * PX_PER_SEC, height: 26}}>
        {rulerTicks.map((t) => (
          <div key={t} style={{position: 'absolute', left: t * PX_PER_SEC - 10, top: 0}}>
            <div style={{fontFamily: F.mono, fontSize: 10, color: C.inkSoft, opacity: 0.85}}>
              0:{String(t).padStart(2, '0')}
            </div>
            <div style={{width: 1.4, height: 6, background: C.inkSoft, opacity: 0.6, marginTop: 2}} />
          </div>
        ))}
        {Array.from({length: 78}).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: (i * 0.2) * PX_PER_SEC,
              top: 22,
              width: 1,
              height: i % 5 === 0 ? 5 : 3,
              background: C.inkSoft,
              opacity: 0.35,
            }}
          />
        ))}
      </div>

      {/* tool rail */}
      <div style={{position: 'absolute', left: 10, top: 40, display: 'flex', flexDirection: 'column', gap: 7}}>
        {['T', 'play', 'music'].map((k) => (
          <div
            key={k}
            style={{
              width: 36,
              height: 34,
              borderRadius: 8,
              background: k === 'play' ? '#DCEEE4' : k === 'T' ? '#F6E9BC' : '#EDE4F7',
              border: `2.2px solid ${C.ink}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: F.hand,
              fontSize: 15,
              color: C.ink,
              transform: 'rotate(-0.8deg)',
            }}
          >
            {k === 'play' ? (
              <svg width={12} height={12} viewBox="0 0 12 12">
                <path d="M2 1 L11 6 L2 11 Z" fill={C.ink} />
              </svg>
            ) : k === 'music' ? (
              <svg width={14} height={14} viewBox="0 0 16 16">
                <path d="M6 12 V4 l7 -2 v8" stroke={C.ink} strokeWidth={1.8} fill="none" />
                <circle cx={4.2} cy={12.2} r={2.1} fill={C.ink} />
                <circle cx={11.2} cy={10.2} r={2.1} fill={C.ink} />
              </svg>
            ) : (
              'T'
            )}
          </div>
        ))}
      </div>

      {/* video track */}
      <div style={{position: 'absolute', left: TRACK_LEFT - 8, top: 44, right: 20, height: 78}}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 4,
            width: 1140,
            height: 68,
            borderRadius: 10,
            background: 'rgba(255,255,255,0.45)',
            border: `1.6px dashed rgba(43,36,31,0.22)`,
          }}
        />
        {CLIPS.map((c, i) => {
          const p = clipProgress(i);
          if (p <= 0) return null;
          const w = c.dur * PX_PER_SEC - 3;
          const bounce = dropBounce ? dropBounce(i) : 0;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: (startOf(i) + 0.02) * PX_PER_SEC,
                top: 6 - bounce * 18,
                width: w,
                height: 64,
                borderRadius: 9,
                overflow: 'hidden',
                border: `2.4px solid ${C.ink}`,
                transform: `scale(${0.86 + 0.14 * p}) rotate(${(1 - p) * 4}deg)`,
                opacity: Math.min(1, p * 2),
              }}
            >
              <ClipThumb art={c.art} w={w} h={64} />
              <div
                style={{
                  position: 'absolute',
                  left: 4,
                  top: 4,
                  background: 'rgba(255,255,255,0.86)',
                  borderRadius: 5,
                  padding: '0 4px',
                  fontFamily: F.hand,
                  fontSize: 9,
                  color: C.ink,
                  border: `1px solid rgba(43,36,31,0.5)`,
                  whiteSpace: 'nowrap',
                }}
              >
                {c.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* audio track */}
      <div style={{position: 'absolute', left: TRACK_LEFT - 8, top: 132, right: 20, height: 52}}>
        {audioProgress > 0 ? (
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: Math.max(2, 13.6 * PX_PER_SEC * audioProgress),
              height: 46,
              borderRadius: 8,
              border: `2.2px solid ${C.ink}`,
              background: '#F0EAFB',
              overflow: 'hidden',
            }}
          >
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 46}}>
              <Waveform width={13.6 * PX_PER_SEC} height={46} />
            </div>
            <div
              style={{
                position: 'absolute',
                left: 6,
                top: 2,
                fontFamily: F.hand,
                fontSize: 9,
                color: C.inkSoft,
                background: 'rgba(255,255,255,0.7)',
                padding: '0 3px',
                borderRadius: 3,
              }}
            >
              ♫ bgm_小克.wav
            </div>
          </div>
        ) : null}
      </div>

      {/* beat markers */}
      {beatsProgress > 0 ? (
        <div style={{position: 'absolute', left: TRACK_LEFT - 6, top: 186, right: 20, height: 26}}>
          {Array.from({length: 30}).map((_, i) => {
            const p = Math.min(1, Math.max(0, beatsProgress * 1.6 - i * 0.032));
            if (p <= 0) return null;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: i * 31 + 4,
                  top: 4,
                  width: 0,
                  height: 0,
                  borderLeft: '5px solid transparent',
                  borderRight: '5px solid transparent',
                  borderTop: `9px solid ${C.yellowDeep}`,
                  opacity: p,
                  transform: `scale(${0.6 + 0.4 * p}) translateY(${(1 - p) * -6}px)`,
                }}
              />
            );
          })}
          <div
            style={{
              position: 'absolute',
              right: 8,
              top: 0,
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              background: C.yellow,
              border: `2px solid ${C.ink}`,
              borderRadius: 7,
              padding: '1px 8px',
              fontFamily: F.hand,
              fontSize: 12,
              color: '#7A5306',
              opacity: Math.min(1, beatsProgress * 2),
            }}
          >
            <span style={{fontSize: 9}}>▼</span> 卡点
          </div>
        </div>
      ) : null}

      {/* playhead */}
      <div
        style={{
          position: 'absolute',
          left: TRACK_LEFT - 6 + playhead * PX_PER_SEC,
          top: 4,
          width: 2.4,
          height: 208,
          background: C.redDeep,
          opacity: 0.9,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: -5,
            top: -2,
            width: 12,
            height: 12,
            background: C.redDeep,
            border: `1.8px solid #7E2A22`,
            borderRadius: 3,
            transform: 'rotate(45deg)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: -4,
            bottom: -4,
            width: 10,
            height: 8,
            background: C.yellow,
            border: `1.8px solid ${C.ink}`,
            borderRadius: 2,
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          right: 14,
          bottom: 8,
          fontFamily: F.mono,
          fontSize: 9,
          color: C.inkSoft,
          opacity: 0.65,
        }}
      >
        1080p · 总时长 0:{Math.floor(10 + playhead).toString().padStart(2, '0')} · 0.03 GB
      </div>
    </SketchBox>
  );
};

export const TIMELINE_TOP = 452;
