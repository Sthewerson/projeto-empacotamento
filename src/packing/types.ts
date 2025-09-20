export type Dim = { h: number; w: number; l: number };
export type Product = Dim & { id: string };
export type PackedBox = {
  boxId: string;
  size: Dim;
  usedVolume: number;
  items: Product[];
};
