import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsPositive, IsString } from 'class-validator';

export class ProductDto {
  @ApiProperty() @IsString() id!: string;
  @ApiProperty() @IsNumber() @IsPositive() h!: number;
  @ApiProperty() @IsNumber() @IsPositive() w!: number;
  @ApiProperty() @IsNumber() @IsPositive() l!: number;
}
