import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, Min } from 'class-validator';

export class CreateInventoryDto {
  @ApiProperty({
    example: 'product-uuid-123',
    description: 'Product ID'
  })
  @IsString()
  productId: string;

  @ApiProperty({
    example: 100,
    description: 'Quantity in stock'
  })
  @IsNumber()
  @Min(0)
  quantity: number;

  @ApiProperty({
    example: 20,
    description: 'Minimum quantity threshold',
    required: false
  })
  @IsNumber()
  @IsOptional()
  @Min(0)
  minThreshold?: number;

  @ApiProperty({
    example: 'warehouse-A',
    description: 'Warehouse location',
    required: false
  })
  @IsString()
  @IsOptional()
  warehouseLocation?: string;

  @ApiProperty({
    example: 'active',
    description: 'Inventory status',
    enum: ['active', 'inactive', 'discontinued'],
    required: false
  })
  @IsString()
  @IsOptional()
  status?: string;
}
