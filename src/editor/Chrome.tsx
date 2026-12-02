import React from 'react';
import {C, F} from '../theme';
import {SketchBox} from '../ui/Sketch';

const pad = (n: number, l = 2) => String(Math.floor(n)).padStart(l, '0');

export const timecode = (seconds: number) => {
  const total = Math.max(0, seconds);
  const m = Math.floor(total / 60);
  const s = Math.floor(total % 60);
  const f = Math.round((total % 1) * 30);
  return `${pad(m)}:${pad(s)}:${pad(f)}`;
};

export const TrafficLights: React.FC<{x?: number; y?: number; scale?: number}> = ({x = 0, y = 0, scale = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, display: 'flex', gap: 7 * scale}}>
    {['#E8735F', '#F2C94C', '#7ECB8F'].map((c) => (
      <div
        key={c}
        style={{
          width: 11 * scale,
          height: 11 * scale,
          borderRadius: 100,
          background: c,
          border: `${1.6 * scale}px solid ${C.ink}`,
        }}
      />
    ))}
  </div>
);

/** Top bar of the editor window: traffic lights, filename, timecode, export. */
export const TitleBar: React.FC<{
  seconds: number;
  exported?: number; // 0..1 highlight amount of the 完成 button
  label?: string;
}> = ({seconds, exported = 0, label = '小克剪辑_最终版_打死不改(3).mp4'}) => {
  return (
    <div style={{position: 'absolute', inset: 0, borderBottom: `2.6px solid ${C.ink}`}}>
      <TrafficLights x={18} y={16} />
      <div
        style={{
          position: 'absolute',
          left: 66,
          top: 12,
          fontFamily: F.hand,
          fontSize: 15,
          color: C.ink,
          opacity: 0.9,
          maxWidth: 340,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
        }}
      >
        {label}
      </div>

      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 7,
          transform: 'translateX(-50%)',
          background: C.ink,
          borderRadius: 7,
          padding: '5px 14px',
          fontFamily: F.mono,
          fontSize: 15,
          letterSpacing: 1,
          color: '#F7F2E7',
          border: `2px solid ${C.ink}`,
        }}
      >
        {timecode(seconds)}
      </div>

      <div
        style={{
          position: 'absolute',
          right: 236,
          top: 14,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          fontFamily: F.hand,
          fontSize: 12,
          color: C.inkSoft,
        }}
      >
        <span style={{width: 6, height: 6, borderRadius: 99, background: C.mintDeep, display: 'inline-block'}} />
        已自动保存
      </div>

      <SketchBox
        style={{left: 1086, top: 8, width: 62, height: 26}}
        radius={10}
        strokeWidth={2.2}
        fill="transparent"
        shadow={false}
        doubleStroke={false}
        filter="B"
        innerStyle={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}
      >
        <span style={{fontFamily: F.mono, fontSize: 11, color: C.inkSoft}}>1080P</span>
      </SketchBox>

      <SketchBox
        style={{left: 1158, top: 6, width: 76, height: 30}}
        radius={9}
        strokeWidth={2.4}
        fill={C.mint}
        shadow={false}
        filter="B"
        innerStyle={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 5,
          fontFamily: F.hand,
          fontSize: 15,
          color: C.ink,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 4}}>
          <svg width={13} height={13} viewBox="0 0 20 20">
            <path d="M10 2 v10 M6 8 l4 5 l4 -5 M3 16 h14" stroke={C.ink} strokeWidth={2.2} fill="none" strokeLinecap="round" />
          </svg>
          {exported > 0.5 ? '完成' : '导出'}
        </div>
      </SketchBox>
      {exported > 0 ? (
        <div
          style={{
            position: 'absolute',
            left: 1158,
            top: 6,
            width: 76,
            height: 30,
            borderRadius: 9,
            background: `rgba(255,252,240,${exported * 0.22})`,
            boxShadow: `0 0 ${14 * exported}px rgba(255,246,200,${exported * 0.95}), 0 0 ${5 * exported}px rgba(255,255,255,${exported})`,
          }}
        />
      ) : null}
    </div>
  );
};
