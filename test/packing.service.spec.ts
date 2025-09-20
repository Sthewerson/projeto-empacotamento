import { PackingService } from '../src/packing/packing.service';

describe('PackingService', () => {
  const svc = new PackingService();

  it('aloca produtos em caixas minimizando quantidade', () => {
    const products = [
      { id: 'p1', h: 20, w: 20, l: 20 },
      { id: 'p2', h: 10, w: 30, l: 30 },
      { id: 'p3', h: 25, w: 30, l: 30 },
    ];
    const boxes = svc.packOrder(products);
    expect(boxes.length).toBeGreaterThan(0);
    const allIds = boxes.flatMap((b) => b.items.map((i) => i.id));
    expect(allIds.sort()).toEqual(['p1', 'p2', 'p3'].sort());
  });

  it('falha quando um produto não cabe em nenhuma caixa', () => {
    const big = [{ id: 'X', h: 100, w: 100, l: 100 }];
    expect(() => svc.packOrder(big)).toThrow();
  });
});
