import { ApiProperty } from '@nestjs/swagger';
import { ArrayMinSize, IsArray } from 'class-validator';
import { OrderDto } from './order.dto';

export class PackingRequestDto {
  @ApiProperty({ type: [OrderDto] })
  @IsArray()
  @ArrayMinSize(1)
  orders!: OrderDto[];
}

export class PackingResponse {
  orders!: Array<{
    orderId: string;
    boxes: Array<{
      boxId: string;
      size: { h: number; w: number; l: number };
      items: string[]; // product ids
    }>;
  }>;
}
