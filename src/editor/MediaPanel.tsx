import React from 'react';
import {C, F} from '../theme';
import {SketchBox} from '../ui/Sketch';
import {DiscoBall, Mascot, NightCity, Ramen, Shiba} from '../art/Art';

type Tab = '素材' | '转场' | '文字';

const Tile: React.FC<{children: React.ReactNode; bg: string}> = ({children, bg}) => (
  <div
    style={{
      position: 'absolute',
      inset: 2,
      borderRadius: 9,
      background: bg,
      border: `2.2px solid ${C.ink}`,
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    {children}
  </div>
);

const Label: React.FC<{text: string; dur?: string}> = ({text, dur}) => (
  <div style={{position: 'absolute', left: 2, bottom: 0, display: 'flex', gap: 3, alignItems: 'center'}}>
    <span style={{fontFamily: F.hand, fontSize: 10.5, color: C.inkSoft}}>{text}</span>
    {dur ? (
      <span
        style={{
          fontFamily: F.mono,
          fontSize: 8.5,
          color: C.inkSoft,
          border: `1.2px solid ${C.inkSoft}`,
          borderRadius: 4,
          padding: '0 3px',
          opacity: 0.8,
        }}
      >
        {dur}
      </span>
    ) : null}
  </div>
);

const mediaList = [
  {label: '夜景.mp4', dur: '2.4s', bg: '#2C3A6E', art: 'city'},
  {label: '拉面.mp4', dur: '2.1s', bg: '#FBEBC8', art: 'ramen'},
  {label: '柴犬.mov', dur: '2.0s', bg: '#CFEFE2', art: 'shiba'},
  {label: '小克猫猫.mp4', dur: '2.8s', bg: '#8A79C8', art: 'disco'},
];

const transitionList = [
  {label: '旋转', bg: '#DFF0EC', icon: 'spin'},
  {label: '翻页', bg: '#D8F0E6', icon: 'page'},
  {label: '故障', bg: '#F8D7DC', icon: 'glitch'},
  {label: '缩放', bg: '#D9E9F7', icon: 'zoom'},
  {label: '滑动', bg: '#FBE7B8', icon: 'slide'},
  {label: '溶解', bg: '#EADFF6', icon: 'fade'},
];

const Icon: React.FC<{name: string; size?: number}> = ({name, size = 26}) => {
  const s = {stroke: C.ink, strokeWidth: 2.2, fill: 'none', strokeLinecap: 'round' as const};
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      {name === 'spin' ? (
        <path d="M16 5 a11 11 0 1 0 11 11 M16 5 v6 M16 5 h6" {...s} />
      ) : name === 'page' ? (
        <g {...s}>
          <path d="M9 6 h12 l4 4 v16 h-12 z" fill="#FBF7EF" />
          <path d="M13 12 h8 M13 17 h8 M13 22 h5" />
        </g>
      ) : name === 'glitch' ? (
        <g {...s}>
          <rect x={7} y={10} width={18} height={12} />
          <path d="M10 14 h12 M10 18 h8" />
        </g>
      ) : name === 'zoom' ? (
        <g {...s}>
          <circle cx={14} cy={14} r={7} />
          <path d="M19 19 l6 6 M11 14 h6 M14 11 v6" />
        </g>
      ) : name === 'slide' ? (
        <g {...s}>
          <path d="M6 12 h14 M6 20 h14" />
          <path d="M22 9 l5 7 l-5 7" />
        </g>
      ) : (
        <g {...s}>
          <rect x={7} y={9} width={12} height={12} opacity={0.9} />
          <rect x={14} y={13} width={12} height={12} strokeDasharray="4 3" />
        </g>
      )}
    </svg>
  );
};

const TextSticker: React.FC<{kind: 'hi' | 'yeah' | 'neon'}> = ({kind}) => {
  if (kind === 'hi') {
    return (
      <div
        style={{
          fontFamily: F.hand,
          fontSize: 21,
          color: '#8A5C0B',
          background: C.yellow,
          border: `2.4px solid ${C.ink}`,
          borderRadius: 10,
          padding: '10px 14px',
          transform: 'rotate(-2deg)',
          WebkitTextStroke: `0.9px ${C.ink}`,
        }}
      >
        前方高能
      </div>
    );
  }
  if (kind === 'yeah') {
    return (
      <div
        style={{
          fontFamily: F.hand,
          fontSize: 19,
          color: C.pinkDeep,
          background: '#FDE7E9',
          border: `2.2px solid ${C.pinkDeep}`,
          borderRadius: 999,
          padding: '9px 20px',
          transform: 'rotate(1.4deg)',
        }}
      >
        好耶～
      </div>
    );
  }
  return (
    <div
      style={{
        fontFamily: F.hand,
        fontSize: 18,
        color: '#CFE3FF',
        background: '#241C3D',
        border: `2.2px solid #6B5C9E`,
        borderRadius: 8,
        padding: '10px 16px',
        letterSpacing: 1,
        textShadow: '0 0 10px #8FA8FF, 0 0 18px #6E8CFF',
        transform: 'rotate(-1deg)',
      }}
    >
      霓虹 NEON
    </div>
  );
};

export const MediaPanel: React.FC<{
  tab: Tab;
  tileProgress: (i: number) => number;
  effectProgress: (i: number) => number;
  stickerProgress: (i: number) => number;
  selectedTile?: number;
}> = ({tab, tileProgress, effectProgress, stickerProgress, selectedTile = -1}) => {
  return (
    <SketchBox style={{left: 34, top: 70, width: 300, height: 332}} radius={13}>
      {/* tabs */}
      <div style={{position: 'absolute', left: 14, top: 11, display: 'flex', gap: 9}}>
        {(['素材', '转场', '文字'] as Tab[]).map((t) => {
          const active = tab === t;
          return (
            <div
              key={t}
              style={{
                width: 76,
                height: 26,
                borderRadius: 8,
                border: `2.2px solid ${C.ink}`,
                background: active ? C.yellow : C.panel,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: F.hand,
                fontSize: 13.5,
                color: C.ink,
                opacity: active ? 1 : 0.65,
                transform: `rotate(${active ? -1.2 : 0}deg)`,
              }}
            >
              {t}
            </div>
          );
        })}
      </div>

      {/* media grid */}
      {tab === '素材' ? (
        <div style={{position: 'absolute', left: 13, top: 48}}>
          {mediaList.map((m, i) => {
            const p = tileProgress(i);
            if (p <= 0) return null;
            const x = (i % 2) * 136;
            const y = Math.floor(i / 2) * 118;
            const sel = selectedTile === i;
            return (
              <div
                key={m.label}
                style={{
                  position: 'absolute',
                  left: x,
                  top: y,
                  width: 126,
                  height: 106,
                  transform: `scale(${p}) rotate(${(i % 2 === 0 ? -1 : 1) * 1.2}deg)`,
                  opacity: Math.min(1, p * 1.6),
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    width: 126,
                    height: 86,
                    borderRadius: 11,
                    border: sel ? `3px solid ${C.mintDeep}` : 'none',
                    background: sel ? 'rgba(142,211,188,0.16)' : 'transparent',
                  }}
                />
                <div style={{position: 'absolute', left: 0, top: 0, width: 126, height: 86}}>
                  <Tile bg={m.bg}>
                    {m.art === 'city' ? (
                      <NightCity width={118} height={78} />
                    ) : m.art === 'ramen' ? (
                      <Ramen width={80} />
                    ) : m.art === 'shiba' ? (
                      <Shiba width={80} />
                    ) : (
                      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                        <Mascot width={42} />
                        <DiscoBall size={24} style={{marginLeft: -8, opacity: 0.9}} />
                      </div>
                    )}
                  </Tile>
                </div>
                <div style={{position: 'absolute', left: 0, top: 90, width: 126, height: 14}}>
                  <Label text={m.label} dur={m.dur} />
                </div>
              </div>
            );
          })}
          {/* empty slots */}
          {[0, 1].map((i) => {
            const p = tileProgress(4 + i);
            if (p <= 0) return null;
            return (
              <div
                key={`empty-${i}`}
                style={{
                  position: 'absolute',
                  left: i * 136,
                  top: 236,
                  width: 126,
                  height: 84,
                  borderRadius: 10,
                  border: `2.2px dashed ${C.inkSoft}`,
                  opacity: 0.5 * p,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 4,
                  transform: `scale(${p})`,
                }}
              >
                <span style={{fontSize: 22, color: C.inkSoft, lineHeight: 1}}>+</span>
                <span style={{fontFamily: F.hand, fontSize: 11, color: C.inkSoft}}>写入素材</span>
              </div>
            );
          })}
        </div>
      ) : null}

      {/* transitions */}
      {tab === '转场' ? (
        <div style={{position: 'absolute', left: 13, top: 48}}>
          {transitionList.map((t, i) => {
            const p = effectProgress(i);
            if (p <= 0) return null;
            return (
              <div
                key={t.label}
                style={{
                  position: 'absolute',
                  left: (i % 2) * 136,
                  top: Math.floor(i / 2) * 90,
                  width: 126,
                  height: 78,
                  borderRadius: 10,
                  background: t.bg,
                  border: `2.4px solid ${C.ink}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 4,
                  opacity: Math.min(1, p * 1.5),
                  transform: `scale(${p}) rotate(${(i % 2 ? 1 : -1) * 1}deg)`,
                }}
              >
                <Icon name={t.icon} />
                <span style={{fontFamily: F.hand, fontSize: 11, color: C.ink}}>{t.label}</span>
              </div>
            );
          })}
        </div>
      ) : null}

      {/* text stickers */}
      {tab === '文字' ? (
        <div style={{position: 'absolute', left: 16, top: 50}}>
          {(['hi', 'yeah', 'neon'] as const).map((k, i) => {
            const p = stickerProgress(i);
            if (p <= 0) return null;
            return (
              <div
                key={k}
                style={{
                  width: 268,
                  height: 76,
                  borderRadius: 10,
                  border: `2.2px solid ${C.ink}`,
                  background: k === 'neon' ? '#2A2140' : k === 'hi' ? '#F7E6B8' : '#F6DDE1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 9,
                  opacity: Math.min(1, p * 1.5),
                  transform: `translateX(${(1 - p) * 30}px)`,
                }}
              >
                <TextSticker kind={k} />
              </div>
            );
          })}
        </div>
      ) : null}
    </SketchBox>
  );
};
