import {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';

let started = false;
const faces: FontFace[] = [];

const startLoading = () => {
  if (started || typeof document === 'undefined') {
    return;
  }
  started = true;
  const defs: Array<[string, string]> = [
    ['KuaiLe', 'fonts/ZCOOLKuaiLe.ttf'],
    ['MaShanZheng', 'fonts/MaShanZheng.ttf'],
  ];
  for (const [family, file] of defs) {
    const face = new FontFace(family, `url(${staticFile(file)})`);
    faces.push(face);
  }
};

/** Blocks the render until both display fonts are ready. */
export const useFonts = () => {
  const [handle] = useState(() => delayRender('Loading fonts'));
  const [done, setDone] = useState(false);

  useEffect(() => {
    startLoading();
    Promise.all(faces.map((f) => f.load().then((loaded) => document.fonts.add(loaded))))
      .then(() => setDone(true))
      .catch(() => setDone(true));
  }, []);

  useEffect(() => {
    if (done) {
      continueRender(handle);
    }
  }, [done, handle]);

  return done;
};
