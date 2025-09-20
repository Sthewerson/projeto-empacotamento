export type BoxSize = {
  id: string;
  h: number;
  w: number;
  l: number;
  volume: number;
};

export const BOXES: BoxSize[] = [
  { id: 'Caixa 1', h: 30, w: 40, l: 80, volume: 30 * 40 * 80 },
  { id: 'Caixa 2', h: 50, w: 50, l: 40, volume: 50 * 50 * 40 },
  { id: 'Caixa 3', h: 50, w: 80, l: 60, volume: 50 * 80 * 60 },
].sort((a, b) => a.volume - b.volume);
