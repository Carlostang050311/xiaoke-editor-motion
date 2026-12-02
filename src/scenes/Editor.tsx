import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../theme';
import {SketchBox} from '../ui/Sketch';
import {TitleBar} from '../editor/Chrome';
import {MediaPanel} from '../editor/MediaPanel';
import {AdjustPanel} from '../editor/AdjustPanel';
import {Timeline} from '../editor/Timeline';
import {Phone} from '../editor/Phone';
import {Mascot, Sparkle} from '../art/Art';
import {Arrow} from '../editor/Arrow';
import {Bubble, KeyCap, SoundWord, Stamp, Plane} from '../editor/Stickers';

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const range = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], clamp);
const win = (f: number, a: number, b: number, fi = 9, fo = 9) =>
  Math.min(range(f, a, a + fi), 1 - range(f, b - fo, b));

export const Editor: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const app = (start: number, cfg = {damping: 14, mass: 0.55, stiffness: 130}) =>
    spring({frame: frame - start, fps, config: cfg});

  /* ---------------------------------------------------------------- camera */
  const drift = 1 + 0.016 * (frame / 735);
  const punch = interpolate(frame, [0, 408, 462, 505, 546, 735], [1, 1, 1.32, 1.32, 1, 1], clamp);
  const punchEase = (punch - 1) / 0.32;
  const S = drift * punch;
  // keep the preview centred while punching in
  const tx = -5 * S * punchEase;
  const ty = 120 * S * punchEase;

  /* ---------------------------------------------------------------- panels */
  const winScale = 0.965 + app(0) * 0.035;
  const mediaA = app(2);
  const adjustA = app(8);
  const phoneA = app(4);
  const timelineA = app(14);

  const tab = frame < 176 ? '素材' : frame < 252 ? '转场' : '文字';

  const tileProgress = (i: number) => {
    const s = 24 + i * 5;
    return Math.max(0, Math.min(1, app(s) * 1.1));
  };
  const effectProgress = (i: number) => Math.max(0, Math.min(1, app(184 + i * 5) * 1.1));
  const stickerProgress = (i: number) => Math.max(0, Math.min(1, app(258 + i * 6) * 1.1));

  /* ---------------------------------------------------------------- phone */
  const black = 1 - range(frame, 14, 24);
  const focus = win(frame, 24, 78, 8, 8);
  const city = win(frame, 74, 150, 10, 10);
  const ramen = win(frame, 146, 210, 10, 10);
  const shiba = win(frame, 206, 306, 10, 10);
  const disco = range(frame, 300, 320);

  const cityZoom = 1 + 0.12 * range(frame, 80, 148) + 0.05 * Math.sin(frame / 9);

  /* ---------------------------------------------------------------- sliders */
  const flash = interpolate(frame, [320, 372], [0, 70], clamp);
  const sat = interpolate(frame, [326, 380], [100, 110], clamp);
  const punchVal = interpolate(frame, [332, 388], [0, 60], clamp);

  /* ---------------------------------------------------------------- timeline */
  const clipProgress = (i: number) => Math.max(0, Math.min(1, app(72 + i * 8) * 1.15));
  const dropBounce = (i: number) => {
    const local = frame - (72 + i * 8);
    if (local < 0 || local > 22) return 0;
    return Math.sin((local / 22) * Math.PI) * 0.9;
  };
  const audioProgress = range(frame, 48, 90);
  const beats = range(frame, 540, 590);

  const playhead = interpolate(
    frame,
    [0, 72, 130, 250, 410, 540, 735],
    [0, 0, 1.4, 5.1, 7.4, 9.7, 11.4],
    clamp,
  );

  /* ---------------------------------------------------------------- mascot */
  const walkIn = interpolate(frame, [42, 82], [-70, 126], clamp);
  const idle = Math.sin(frame / 7) * 2.5;
  const mascotX = (() => {
    if (frame < 250) return walkIn;
    if (frame < 300) return interpolate(frame, [250, 300], [126, 214], clamp);
    if (frame < 540) return interpolate(frame, [300, 460, 540], [214, 262, 320], clamp);
    return interpolate(frame, [540, 600], [320, 690], clamp);
  })();
  const mascotBounce = Math.abs(Math.sin(frame / 6)) * (frame < 82 || (frame > 540 && frame < 600) ? 7 : 2);

  const mascotVisible = range(frame, 40, 50);

  /* ---------------------------------------------------------------- stickers */
  const swooshA = (() => {
    const s = 94;
    const p = range(frame, s, s + 10);
    const out = 1 - range(frame, s + 26, s + 40);
    return Math.min(p, out);
  })();
  const swooshB = (() => {
    const s = 112;
    const p = range(frame, s, s + 10);
    const out = 1 - range(frame, s + 26, s + 40);
    return Math.min(p, out);
  })();

  const exported = range(frame, 580, 606);
  const doneLabel = frame > 596;

  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${tx}px, ${ty}px) scale(${S})`,
          transformOrigin: '50% 50%',
        }}
      >
        {/* window */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transform: `scale(${winScale})`,
            transformOrigin: '50% 50%',
            opacity: Math.min(1, app(0) * 1.4),
          }}
        >
          <SketchBox style={{left: 16, top: 14, width: 1248, height: 692}} radius={16} filter="C">
            <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 42}}>
              <TitleBar seconds={2.2 + frame / 30} exported={exported} />
            </div>
          </SketchBox>
        </div>

        {/* media library */}
        <div
          style={{
            transform: `scale(${0.95 + mediaA * 0.05})`,
            transformOrigin: '10% 10%',
            opacity: Math.min(1, mediaA * 1.5),
          }}
        >
          <MediaPanel
            tab={tab}
            tileProgress={tileProgress}
            effectProgress={effectProgress}
            stickerProgress={stickerProgress}
            selectedTile={frame > 300 ? 3 : frame > 86 ? 4 : -1}
          />
        </div>

        {/* inspector */}
        <div
          style={{
            transform: `scale(${0.95 + adjustA * 0.05})`,
            transformOrigin: '100% 10%',
            opacity: Math.min(1, adjustA * 1.5),
          }}
        >
          <AdjustPanel v={{flash, sat, punch: punchVal, speed: 1}} />
        </div>

        {/* preview */}
        <div
          style={{
            position: 'absolute',
            left: 556,
            top: 66,
            transform: `scale(${0.86 * (0.9 + phoneA * 0.1)})`,
            transformOrigin: '50% 0%',
            opacity: Math.min(1, phoneA * 1.5),
          }}
        >
          <Phone
            layers={{black, focus, city, ramen, shiba, disco}}
            zoom={cityZoom}
            glow={flash / 100}
            pulse={Math.sin(frame / 5) * 0.5 + 0.5}
          />
        </div>

        {/* timeline */}
        <div
          style={{
            transform: `translateY(${(1 - timelineA) * 26}px)`,
            opacity: Math.min(1, timelineA * 1.5),
          }}
        >
          <Timeline
            clipProgress={clipProgress}
            audioProgress={audioProgress}
            playhead={playhead}
            beatsProgress={beats}
            dropBounce={dropBounce}
          />
        </div>

        {/* 唰！ */}
        {swooshA > 0 ? (
          <SoundWord
            text="唰！"
            size={38}
            rotate={-14}
            style={{
              left: 402,
              top: 372,
              opacity: swooshA,
              transform: `rotate(-14deg) scale(${0.7 + swooshA * 0.35})`,
            }}
          />
        ) : null}
        {swooshB > 0 ? (
          <SoundWord
            text="唰！"
            size={38}
            rotate={11}
            style={{
              left: 540,
              top: 366,
              opacity: swooshB,
              transform: `rotate(11deg) scale(${0.7 + swooshB * 0.35})`,
            }}
          />
        ) : null}

        {/* 前方高能预警 marker above the clips */}
        {frame > 296 ? (
          <div
            style={{
              position: 'absolute',
              left: 470,
              top: 452 - 34,
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              background: C.yellow,
              border: `2.2px solid ${C.ink}`,
              borderRadius: 7,
              padding: '2px 9px',
              fontFamily: F.hand,
              fontSize: 11,
              color: '#7A5306',
              opacity: Math.min(1, range(frame, 296, 310)),
              transform: `translateY(${(1 - range(frame, 296, 310)) * 10}px)`,
            }}
          >
            <span style={{fontSize: 10}}>T</span> 前方高能预警
          </div>
        ) : null}

        {/* stamp */}
        {frame > 292 ? (
          <Stamp
            style={{
              left: 762,
              top: 150,
              opacity: Math.min(1, range(frame, 292, 306)),
              transform: `rotate(-12deg) scale(${1.35 - 0.35 * Math.min(1, range(frame, 292, 310))})`,
            }}
          />
        ) : null}

        {/* Ctrl+Z keycap */}
        {frame > 262 && frame < 340 ? (
          <KeyCap
            label="Ctrl+Z"
            style={{
              left: mascotX - 20,
              top: 486,
              width: 118,
              height: 52,
              opacity: Math.min(1, range(frame, 262, 276)) * (1 - range(frame, 322, 340)),
              transform: `rotate(-3deg) scale(${0.9 + 0.1 * Math.min(1, range(frame, 262, 276))})`,
            }}
          />
        ) : null}

        {/* paper plane near the export button */}
        {frame > 536 ? (
          <>
            <Plane
              size={40}
              style={{
                left: 900 + Math.sin((frame - 536) / 12) * 8,
                top: 56 + Math.cos((frame - 536) / 14) * 6,
                transform: `rotate(${-18 + Math.sin((frame - 536) / 10) * 8}deg)`,
                opacity: Math.min(1, range(frame, 536, 552)),
              }}
            />
            <SoundWord
              text="咻！"
              size={30}
              rotate={-8}
              color="#CFE7DA"
              style={{left: 856, top: 30, opacity: Math.min(1, range(frame, 536, 550)) * (1 - range(frame, 596, 620))}}
            />
          </>
        ) : null}

        {/* mascot */}
        {mascotVisible > 0 ? (
          <div
            style={{
              position: 'absolute',
              left: mascotX,
              top: 424 - mascotBounce,
              opacity: mascotVisible,
              zIndex: 20,
            }}
          >
            <Mascot width={74} pose={frame > 540 && frame < 610 ? 'walk' : 'stand'} />
            {frame > 600 ? <Sparkle size={14} color="#FFE9A8" style={{position: 'absolute', left: -16, top: 6}} /> : null}
            {frame > 600 ? <Sparkle size={10} color="#FFE9A8" style={{position: 'absolute', left: 70, top: 40}} /> : null}
          </div>
        ) : null}

        {/* 开工！ bubble */}
        {frame > 50 && frame < 110 ? (
          <Bubble
            text="开工！"
            style={{
              left: mascotX + 24,
              top: 396,
              width: 96,
              height: 38,
              opacity: Math.min(1, range(frame, 50, 60)) * (1 - range(frame, 98, 110)),
              transform: `scale(${1.15 - 0.15 * Math.min(1, range(frame, 50, 62))})`,
              zIndex: 21,
            }}
          />
        ) : null}

        {/* red arrows */}
        <Arrow
          x1={mascotX + 66}
          y1={448}
          x2={700}
          y2={300}
          bend={70}
          progress={range(frame, 186, 224) * (1 - range(frame, 236, 254))}
        />
        <Arrow
          x1={mascotX + 60}
          y1={452}
          x2={1214}
          y2={52}
          bend={-150}
          progress={range(frame, 296, 344) * (1 - range(frame, 412, 440))}
        />

        {/* 闪光 kick when the slider is pushed up */}
        {frame > 362 && frame < 430 ? (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(255,247,222,1)',
              opacity: 0.34 * Math.sin(((frame - 362) / 68) * Math.PI),
              pointerEvents: 'none',
            }}
          />
        ) : null}

        {/* end-of-cut flash */}
        {frame > 600 && frame < 660 ? (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `rgba(255,248,230,${0.35 * Math.sin(((frame - 600) / 60) * Math.PI)})`,
              pointerEvents: 'none',
            }}
          />
        ) : null}
      </div>

      {/* fade for the label swap */}
      {doneLabel ? null : null}
    </div>
  );
};
