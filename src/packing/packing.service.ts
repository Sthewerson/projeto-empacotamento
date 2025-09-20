import { Injectable } from '@nestjs/common';
import { BOXES } from '../common/boxes';
import { Dim, Product, PackedBox } from './types';

function volume(d: Dim) {
  return d.h * d.w * d.l;
}

// Verifica se produto cabe na caixa considerando rotações (6 permutações)
function fits(prod: Dim, box: Dim): boolean {
  const perms: Dim[] = [
    { h: prod.h, w: prod.w, l: prod.l },
    { h: prod.h, w: prod.l, l: prod.w },
    { h: prod.w, w: prod.h, l: prod.l },
    { h: prod.w, w: prod.l, l: prod.h },
    { h: prod.l, w: prod.h, l: prod.w },
    { h: prod.l, w: prod.w, l: prod.h },
  ];
  return perms.some((p) => p.h <= box.h && p.w <= box.w && p.l <= box.l);
}

/**
 * Heurística gulosa:
 * 1) Ordena produtos por volume desc.
 * 2) Para cada produto: tenta alocar em alguma caixa aberta (que caiba por dimensão e volume restante).
 * 3) Se não couber, abre uma nova caixa do MENOR tamanho possível que comporte o produto.
 * 4) Critério de minimização: preferimos aproveitar caixas já abertas; senão, abrimos a menor caixa possível.
 * Observação: é uma aproximação (bin packing 3D é NP-difícil). Consideramos volume + checagem de dimensões por item.
 */
@Injectable()
export class PackingService {
  packOrder(products: Product[]) {
    const sorted = [...products].sort((a, b) => volume(b) - volume(a));
    const boxes: PackedBox[] = [];

    for (const prod of sorted) {
      const prodVol = volume(prod);

      // 1) tentar caixas abertas
      let placed = false;
      for (const b of boxes) {
        const boxDim = b.size;
        const remaining = volume(boxDim) - b.usedVolume;
        if (remaining >= prodVol && fits(prod, boxDim)) {
          b.items.push(prod);
          b.usedVolume += prodVol;
          placed = true;
          break;
        }
      }
      if (placed) continue;

      // 2) abrir nova caixa: menor que caiba
      const candidate = BOXES.find((bx) => fits(prod, bx));
      if (!candidate) {
        // produto não cabe em nenhuma caixa -> falha explícita
        throw new Error(
          `Produto ${prod.id} não cabe em nenhuma caixa disponível.`,
        );
      }
      boxes.push({
        boxId: candidate.id,
        size: { h: candidate.h, w: candidate.w, l: candidate.l },
        usedVolume: prodVol,
        items: [prod],
      });
    }

    // Agrupar por id de caixa (o pedido pode abrir várias do mesmo tipo)
    // Mantemos a lista como está para refletir cada unidade usada.
    return boxes;
  }
}
