import { ApiProperty } from '@nestjs/swagger';
import { ArrayMinSize, IsArray, IsString } from 'class-validator';
import { ProductDto } from './product.dto';

export class OrderDto {
  @ApiProperty() @IsString() orderId!: string;

  @ApiProperty({ type: [ProductDto] })
  @IsArray()
  @ArrayMinSize(1)
  products!: ProductDto[];
}
