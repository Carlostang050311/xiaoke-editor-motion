import React from 'react';
import {C, F} from '../theme';
import {SketchBox} from '../ui/Sketch';

const Slider: React.FC<{label: string; value: number; text: string; accent?: string}> = ({
  label,
  value,
  text,
  accent = C.mintDeep,
}) => (
  <div style={{marginBottom: 14}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '0 2px'}}>
      <span style={{fontFamily: F.hand, fontSize: 13.5, color: C.ink}}>{label}</span>
      <span style={{fontFamily: F.mono, fontSize: 11.5, color: C.inkSoft}}>{text}</span>
    </div>
    <div style={{position: 'relative', height: 18, marginTop: 3, marginLeft: 7, marginRight: 7}}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 7,
          height: 4,
          borderRadius: 4,
          background: '#E2D8C9',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          width: `${value * 100}%`,
          top: 7,
          height: 4,
          borderRadius: 4,
          background: accent,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: `calc(${value * 100}% - 7px)`,
          top: 0,
          width: 14,
          height: 14,
          borderRadius: 99,
          background: C.panel,
          border: `2.2px solid ${C.ink}`,
          boxShadow: '0 1px 2px rgba(0,0,0,0.15)',
        }}
      />
    </div>
  </div>
);

export const AdjustPanel: React.FC<{
  v: {flash: number; sat: number; punch: number; speed: number};
  opacity?: number;
}> = ({v, opacity = 1}) => {
  return (
    <div style={{position: 'absolute', left: 986, top: 70, width: 260, height: 300, opacity}}>
      <SketchBox style={{inset: 0}} radius={13}>
        <div style={{position: 'absolute', left: 16, top: 10}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 6}}>
            <span style={{fontFamily: F.hand, fontSize: 19, color: C.ink}}>调整</span>
            <span style={{fontSize: 15, color: C.yellowDeep}}>✦</span>
          </div>
          <div style={{width: 208, height: 2, background: C.ink, opacity: 0.35, marginTop: 4}} />
        </div>
        <div style={{position: 'absolute', left: 16, right: 26, top: 52}}>
          <Slider label="闪光" value={v.flash / 100} text={`${Math.round(v.flash)}%`} />
          <Slider label="饱和度" value={v.sat / 100} text={`${Math.round(v.sat)}%`} />
          <Slider label="缩放冲击" value={v.punch / 100} text={`${Math.round(v.punch)}%`} />
          <Slider label="速度" value={v.speed / 2} text={`${v.speed.toFixed(1)}x`} />
        </div>
      </SketchBox>
    </div>
  );
};
