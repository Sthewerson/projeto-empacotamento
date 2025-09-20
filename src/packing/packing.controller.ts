import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PackingRequestDto, PackingResponse } from './dto/request.dto';
import { PackingService } from './packing.service';
import { JwtGuard } from '../auth/jwt.guard';

import { RequisicaoBrDto, RespostaBr } from './dto/br.dto';
import { BOXES } from '../common/boxes';

@ApiTags('packing')
@Controller('api/v1/packing')
export class PackingController {
  constructor(private readonly service: PackingService) {}

  @Post('calculate')
  @ApiOperation({
    summary: 'Calcula caixas e aloca produtos por pedido (schema EN)',
  })
  @ApiBearerAuth()
  @UseGuards(JwtGuard)
  calculate(@Body() body: PackingRequestDto): PackingResponse {
    const response: PackingResponse = { orders: [] };
    for (const order of body.orders) {
      const boxes = this.service.packOrder(order.products);
      response.orders.push({
        orderId: order.orderId,
        boxes: boxes.map((b) => ({
          boxId: b.boxId,
          size: b.size,
          items: b.items.map((i) => i.id),
        })),
      });
    }
    return response;
  }

  @Post('calculate-br')
  @ApiOperation({
    summary:
      'Calcula caixas e aloca produtos (schema pt-BR: pedidos/produtos/dimensoes)',
  })
  @ApiBearerAuth()
  @UseGuards(JwtGuard)
  calculateBr(@Body() body: RequisicaoBrDto): RespostaBr {
    // verifica se cabem em alguma caixa (considerando rotações)
    function fitsAny(h: number, w: number, l: number) {
      const perms = [
        { h, w, l },
        { h, w: l, l: w },
        { h: w, w: h, l },
        { h: w, w: l, l: h },
        { h: l, w: h, l: w },
        { h: l, w, l: h },
      ];
      return BOXES.some((bx) =>
        perms.some((p) => p.h <= bx.h && p.w <= bx.w && p.l <= bx.l),
      );
    }

    const resposta: RespostaBr = { pedidos: [] };

    for (const pedido of body.pedidos) {
      const inaptos: string[] = [];
      const aptos: Array<{ id: string; h: number; w: number; l: number }> = [];

      for (const p of pedido.produtos) {
        const { altura, largura, comprimento } = p.dimensoes;
        if (!fitsAny(altura, largura, comprimento)) inaptos.push(p.produto_id);
        else
          aptos.push({
            id: p.produto_id,
            h: altura,
            w: largura,
            l: comprimento,
          });
      }

      const caixas: Array<{
        caixa_id: string | null;
        produtos: string[];
        observacao?: string;
      }> = [];

      if (aptos.length > 0) {
        const packed = this.service.packOrder(aptos);
        for (const c of packed) {
          caixas.push({
            caixa_id: c.boxId,
            produtos: c.items.map((i) => i.id),
          });
        }
      }

      for (const pid of inaptos) {
        caixas.push({
          caixa_id: null,
          produtos: [pid],
          observacao: 'Produto não cabe em nenhuma caixa disponível.',
        });
      }

      resposta.pedidos.push({ pedido_id: pedido.pedido_id, caixas });
    }

    return resposta;
  }
}
