import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, Min } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({
    example: 'Laptop',
    description: 'Product name'
  })
  @IsString()
  name: string;

  @ApiProperty({
    example: 'High-performance gaming laptop',
    description: 'Product description',
    required: false
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    example: 999.99,
    description: 'Product price'
  })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({
    example: 50,
    description: 'Stock quantity'
  })
  @IsNumber()
  @Min(0)
  stock: number;

  @ApiProperty({
    example: 'electronics',
    description: 'Product category',
    required: false
  })
  @IsString()
  @IsOptional()
  category?: string;
}
