import React from 'react';
import {C, F, rnd} from '../theme';
import {DiscoBall, Mascot, NightCity, Ramen, Shiba, Sparkle} from '../art/Art';

const SCREEN_W = 194;
const SCREEN_H = 382;

const CityLayer: React.FC<{zoom: number}> = ({zoom}) => (
  <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: -8, transform: `scale(${zoom})`}}>
      <NightCity width={SCREEN_W + 16} height={SCREEN_H + 16} />
    </div>
  </div>
);

const FocusLayer: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: '#B9B4AE', overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, filter: 'blur(7px)', transform: 'scale(1.12)'}}>
      <div style={{position: 'absolute', inset: 0, background: '#C9C2B8'}} />
      <div style={{position: 'absolute', left: 30, top: 150}}>
        <Ramen width={140} />
      </div>
    </div>
    <svg width={SCREEN_W} height={SCREEN_H} style={{position: 'absolute', inset: 0}}>
      <g stroke="#F2F0EB" strokeWidth={3} fill="none" strokeLinecap="round">
        <path d="M74 168 v-16 h16" />
        <path d="M120 168 v-16 h-16" />
        <path d="M74 214 v16 h16" />
        <path d="M120 214 v16 h-16" />
      </g>
    </svg>
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 176,
        textAlign: 'center',
        fontFamily: F.hand,
        fontSize: 15,
        color: '#F6F3EC',
        letterSpacing: 2,
        textShadow: '0 1px 4px rgba(0,0,0,0.45)',
      }}
    >
      对焦中...
    </div>
  </div>
);

const RamenLayer: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: '#F7E2B9', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 22, top: 22, display: 'flex', gap: 6}}>
      {['·', '拉', '面'].map((t, i) => (
        <div
          key={i}
          style={{
            width: 46,
            height: 46,
            borderRadius: 8,
            background: i === 0 ? '#3B4E9E' : '#41579F',
            border: `2.4px solid ${C.ink}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: F.hand,
            fontSize: 24,
            color: '#FBF4E7',
          }}
        >
          {t}
        </div>
      ))}
    </div>
    <div style={{position: 'absolute', left: 6, top: 108}}>
      <Ramen width={SCREEN_W - 10} />
    </div>
    {[0, 1, 2, 3].map((i) => (
      <Sparkle
        key={i}
        size={i % 2 ? 12 : 16}
        color="#FFF2C0"
        style={{position: 'absolute', left: 18 + rnd(i) * 150, top: 100 + rnd(i + 9) * 200}}
      />
    ))}
  </div>
);

const ShibaLayer: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: '#D8F1E7', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 20, top: 90}}>
      <Shiba width={156} />
    </div>
    <div
      style={{
        position: 'absolute',
        left: 18,
        top: 250,
        fontFamily: F.hand,
        fontSize: 15,
        color: '#8A5C0B',
        background: C.yellow,
        border: `2.2px solid ${C.ink}`,
        borderRadius: 6,
        padding: '3px 8px',
        WebkitTextStroke: `0.7px ${C.ink}`,
        transform: 'rotate(-2deg)',
      }}
    >
      前方高能预警
    </div>
    <Sparkle size={13} color="#FBD1DC" style={{position: 'absolute', left: 150, top: 60}} />
    <Sparkle size={9} color="#FBD1DC" style={{position: 'absolute', left: 30, top: 60}} />
  </div>
);

const DiscoLayer: React.FC<{glow: number; pulse: number}> = ({glow, pulse}) => (
  <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, #6E5BB4 0%, #A277C9 45%, #C68FC4 100%)',
      }}
    />
    {/* light beams */}
    <div
      style={{
        position: 'absolute',
        left: -20,
        top: 40,
        width: 240,
        height: 260,
        background: `conic-gradient(from 200deg at 50% 0%, rgba(255,255,255,0.22), rgba(255,255,255,0) 40%)`,
        opacity: 0.5 + glow * 0.4,
        filter: 'blur(6px)',
      }}
    />
    <div style={{position: 'absolute', left: SCREEN_W / 2 - 26, top: 6}}>
      <DiscoBall size={52} />
    </div>
    {/* checker floor */}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 128, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, background: '#4C3E86'}} />
      {Array.from({length: 6}).map((_, r) =>
        Array.from({length: 7}).map((__, c) => (
          <div
            key={`${r}-${c}`}
            style={{
              position: 'absolute',
              left: c * 34 - r * 4,
              top: r * 22,
              width: 34,
              height: 22,
              background: (r + c) % 2 === 0 ? '#8FA0D8' : '#5E4E9C',
              opacity: 0.9,
              transform: `skewX(${-8 + r * 2}deg)`,
            }}
          />
        )),
      )}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(180deg, rgba(120,90,170,0.55), rgba(60,45,100,0.1))`,
        }}
      />
    </div>
    <div
      style={{
        position: 'absolute',
        left: 37,
        top: 214,
        transform: `scale(${0.9 * (1 + pulse * 0.05)})`,
        filter: glow > 0.02 ? `drop-shadow(0 0 ${glow * 16}px rgba(255,240,200,0.95))` : undefined,
      }}
    >
      <Mascot width={120} pose="cheer" />
    </div>
    {[0, 1, 2, 3, 4].map((i) => (
      <Sparkle
        key={i}
        size={8 + rnd(i + 3) * 10}
        color="#FFE9A8"
        style={{
          position: 'absolute',
          left: 10 + rnd(i + 11) * 170,
          top: 120 + rnd(i + 21) * 220,
          opacity: 0.55 + glow * 0.45,
        }}
      />
    ))}
  </div>
);

export const Phone: React.FC<{
  layers: Record<string, number>;
  zoom?: number;
  pulse?: number;
  glow?: number;
  showTransport?: boolean;
  scale?: number;
  children?: React.ReactNode;
}> = ({layers, zoom = 1, pulse = 0, glow = 0, showTransport = true, scale = 1, children}) => {
  const op = (k: string) => layers[k] ?? 0;
  return (
    <div style={{position: 'absolute', width: 208, height: 396, transform: `scale(${scale})`}}>
      {/* body */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 30,
          background: '#241F1C',
          border: `2.6px solid ${C.ink}`,
          boxShadow: '0 6px 14px rgba(70,50,35,0.28)',
        }}
      />
      {/* side buttons */}
      <div style={{position: 'absolute', left: -3, top: 96, width: 4, height: 26, background: '#241F1C', borderRadius: 2}} />
      <div style={{position: 'absolute', left: -3, top: 132, width: 4, height: 34, background: '#241F1C', borderRadius: 2}} />
      <div style={{position: 'absolute', right: -3, top: 120, width: 4, height: 48, background: '#241F1C', borderRadius: 2}} />
      {/* screen */}
      <div
        style={{
          position: 'absolute',
          left: 7,
          top: 7,
          width: SCREEN_W,
          height: SCREEN_H,
          borderRadius: 24,
          overflow: 'hidden',
          background: '#0E0C14',
        }}
      >
        <div style={{position: 'absolute', inset: 0, opacity: op('black')}}>
          <div style={{position: 'absolute', inset: 0, background: '#100E12'}} />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: op('focus')}}>
          <FocusLayer />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: op('city')}}>
          <CityLayer zoom={zoom} />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: op('ramen')}}>
          <RamenLayer />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: op('shiba')}}>
          <ShibaLayer />
        </div>
        <div style={{position: 'absolute', inset: 0, opacity: op('disco')}}>
          <DiscoLayer glow={glow} pulse={pulse} />
        </div>
        <div style={{position: 'absolute', inset: 0}}>{children}</div>
        {/* notch */}
        <div
          style={{
            position: 'absolute',
            left: SCREEN_W / 2 - 22,
            top: 6,
            width: 44,
            height: 11,
            borderRadius: 99,
            background: '#2A2522',
            border: `1.4px solid rgba(255,255,255,0.12)`,
          }}
        />
      </div>

      {showTransport ? (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: -34,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 22,
          }}
        >
          {['prev', 'play', 'next'].map((k) => (
            <div key={k} style={{opacity: 0.85}}>
              {k === 'play' ? (
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 99,
                    border: `2px solid ${C.ink}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg width={9} height={9} viewBox="0 0 10 10">
                    <path d="M1 0 L9 5 L1 10 Z" fill={C.ink} />
                  </svg>
                </div>
              ) : (
                <svg width={16} height={14} viewBox="0 0 20 16">
                  <path
                    d={k === 'prev' ? 'M16 1 L16 15 M14 8 L4 1 L4 15 Z' : 'M4 1 L4 15 M6 8 L16 1 L16 15 Z'}
                    stroke={C.ink}
                    strokeWidth={1.8}
                    fill="none"
                  />
                </svg>
              )}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};
