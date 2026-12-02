import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../theme';
import {SketchBox} from '../ui/Sketch';
import {TitleBar} from '../editor/Chrome';
import {MediaPanel} from '../editor/MediaPanel';
import {AdjustPanel} from '../editor/AdjustPanel';
import {Timeline} from '../editor/Timeline';
import {Phone} from '../editor/Phone';
import {Mascot} from '../art/Art';

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const range = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], clamp);

const PostOverlay: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, fontFamily: F.hand}}>
    {/* caption on the clip */}
    <div
      style={{
        position: 'absolute',
        left: 16,
        top: 58,
        fontSize: 34,
        color: '#F7DE7A',
        WebkitTextStroke: '3.4px #2B241F',
        paintOrder: 'stroke fill',
        transform: 'rotate(-6deg)',
        letterSpacing: 1,
        filter: 'drop-shadow(2px 3px 0 rgba(0,0,0,0.25))',
      }}
    >
      拿捏了!
    </div>

    {/* right rail */}
    <div style={{position: 'absolute', right: 8, top: 26, width: 44, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9}}>
      <div
        style={{
          width: 26,
          height: 26,
          borderRadius: 99,
          background: C.red,
          border: '2px solid #FFF6E4',
          position: 'relative',
        }}
      >
        <span style={{position: 'absolute', left: 6, top: 9, width: 2.4, height: 8, background: '#2B241F'}} />
        <span style={{position: 'absolute', left: 15, top: 9, width: 2.4, height: 8, background: '#2B241F'}} />
      </div>
      {[
        {icon: '♥', label: '10.2w', color: '#F4B8C4'},
        {icon: '💬', label: '2333', color: '#FFF6E4'},
        {icon: '↗', label: '分享', color: '#FFF6E4'},
      ].map((it) => (
        <div key={it.label} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1}}>
          <span style={{fontSize: 17, color: it.color, lineHeight: 1}}>{it.icon}</span>
          <span style={{fontSize: 8.5, color: '#FFF6E4'}}>{it.label}</span>
        </div>
      ))}
    </div>

    {/* footer */}
    <div style={{position: 'absolute', left: 14, bottom: 16}}>
      <div style={{fontSize: 12.5, color: '#FFF6E4'}}>@小克 · Opus 5.5</div>
      <div style={{fontSize: 8.5, color: 'rgba(255,246,228,0.85)', marginTop: 2}}>
        #AI剪辑 #卡点 #code2video
      </div>
    </div>
  </div>
);

const StickyNote: React.FC<{p: number}> = ({p}) => (
  <div
    style={{
      position: 'absolute',
      left: 44,
      top: 118,
      width: 314,
      height: 246,
      transform: `translateX(${(1 - p) * -120}px) rotate(${-3.5 + (1 - p) * -4}deg)`,
      opacity: p,
    }}
  >
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: '#FFFDF6',
        border: `2.6px solid ${C.ink}`,
        borderRadius: 6,
        boxShadow: '4px 8px 16px rgba(80,60,40,0.22)',
      }}
    />
    {/* ruled lines */}
    {[0, 1, 2, 3, 4].map((i) => (
      <div
        key={i}
        style={{
          position: 'absolute',
          left: 8,
          right: 8,
          top: 66 + i * 38,
          height: 1,
          background: 'rgba(120,140,160,0.25)',
        }}
      />
    ))}
    {/* tape */}
    <div
      style={{
        position: 'absolute',
        left: 96,
        top: -14,
        width: 106,
        height: 28,
        background: 'rgba(246,214,120,0.75)',
        border: '1px solid rgba(200,170,90,0.5)',
        transform: 'rotate(-2deg)',
      }}
    />
    <div
      style={{
        position: 'absolute',
        left: 22,
        top: 16,
        fontFamily: F.hand,
        fontSize: 26,
        color: '#3B3530',
      }}
    >
      30 秒剪完，
    </div>
    <div
      style={{
        position: 'absolute',
        left: 18,
        top: 66,
        fontFamily: F.script,
        fontSize: 62,
        color: '#232019',
        lineHeight: 1,
      }}
    >
      Opus 5.5
    </div>
    <div
      style={{
        position: 'absolute',
        left: 28,
        top: 142,
        width: 238,
        height: 5,
        borderRadius: 4,
        background: '#C0503F',
        transform: 'rotate(-1.4deg)',
        opacity: 0.9,
      }}
    />
    <div
      style={{
        position: 'absolute',
        left: 64,
        top: 176,
        fontFamily: F.hand,
        fontSize: 23,
        color: '#3B3530',
      }}
    >
      — 小克 收工 ✨
    </div>
  </div>
);

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({frame, fps, config: {damping: 13, mass: 0.6, stiffness: 120}});
  const noteP = range(frame, 16, 42);
  const dim = interpolate(frame, [0, 18], [0.86, 0.42], clamp);

  return (
    <div style={{position: 'absolute', inset: 0}}>
      {/* dimmed editor behind */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: dim,
          filter: 'saturate(0.55) brightness(1.06)',
        }}
      >
        <SketchBox style={{left: 14, top: 12, width: 1252, height: 694}} radius={16} filter="C">
          <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 42}}>
            <TitleBar seconds={29.2} exported={1} />
          </div>
        </SketchBox>
        <MediaPanel tab="文字" tileProgress={() => 1} effectProgress={() => 1} stickerProgress={() => 1} />
        <AdjustPanel v={{flash: 70, sat: 110, punch: 60, speed: 1}} />
        <Timeline
          clipProgress={() => 1}
          audioProgress={1}
          playhead={11.4}
          beatsProgress={1}
          dropBounce={() => 0}
        />
      </div>

      {/* final phone */}
      <div
        style={{
          position: 'absolute',
          left: 396,
          top: 76,
          transform: `scale(${1.28 * (0.92 + enter * 0.08)})`,
          transformOrigin: '50% 40%',
        }}
      >
        <Phone
          layers={{black: 0, focus: 0, city: 0, ramen: 0, shiba: 0, disco: 1}}
          glow={0.55}
          pulse={Math.sin(frame / 6) * 0.5 + 0.5}
          showTransport={false}
        >
          <PostOverlay />
        </Phone>
      </div>

      <StickyNote p={noteP} />

      {/* mascot, cool pose */}
      <div
        style={{
          position: 'absolute',
          left: 872,
          top: 462,
          transform: `translateY(${Math.sin(frame / 8) * 4}px) scale(${0.9 + enter * 0.1})`,
        }}
      >
        <Mascot width={104} sunnies pose="cool" />
      </div>
    </div>
  );
};
