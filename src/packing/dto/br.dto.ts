import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMinSize,
  IsArray,
  IsNumber,
  IsPositive,
  IsString,
} from 'class-validator';

export class DimensoesDto {
  @ApiProperty() @IsNumber() @IsPositive() altura!: number;
  @ApiProperty() @IsNumber() @IsPositive() largura!: number;
  @ApiProperty() @IsNumber() @IsPositive() comprimento!: number;
}

export class ProdutoBrDto {
  @ApiProperty() @IsString() produto_id!: string;
  @ApiProperty({ type: DimensoesDto }) dimensoes!: DimensoesDto;
}

export class PedidoBrDto {
  @ApiProperty() @IsNumber() pedido_id!: number;
  @ApiProperty({ type: [ProdutoBrDto] })
  @IsArray()
  @ArrayMinSize(1)
  produtos!: ProdutoBrDto[];
}

export class RequisicaoBrDto {
  @ApiProperty({ type: [PedidoBrDto] })
  @IsArray()
  @ArrayMinSize(1)
  pedidos!: PedidoBrDto[];
}

export type RespostaBr = {
  pedidos: Array<{
    pedido_id: number;
    caixas: Array<{
      caixa_id: string | null;
      produtos: string[];
      observacao?: string;
    }>;
  }>;
};
