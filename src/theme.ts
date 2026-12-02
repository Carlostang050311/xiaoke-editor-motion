export const C = {
  paper: '#EADFD1',
  paperDeep: '#E0D2C1',
  panel: '#FCF7EE',
  panelWarm: '#F7EFE2',
  ink: '#2B241F',
  inkSoft: '#6A5C50',
  line: '#2B241F',
  mint: '#8ED3BC',
  mintDeep: '#5EB79C',
  pink: '#F6C8CE',
  pinkDeep: '#EE9FAB',
  yellow: '#F8D978',
  yellowDeep: '#E7B93C',
  red: '#D25B4C',
  redDeep: '#B4473A',
  purple: '#A99BE6',
  purpleDeep: '#8478CE',
  navy: '#283566',
  navyDeep: '#1B2449',
};

export const F = {
  hand: '"KuaiLe", "MaShanZheng", sans-serif',
  script: '"MaShanZheng", cursive',
  mono: '"Mono", "KuaiLe", monospace',
};

/** deterministic pseudo random in [0,1) */
export const rnd = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
