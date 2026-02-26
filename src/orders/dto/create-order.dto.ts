import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsArray, IsOptional, Min } from 'class-validator';

export class CreateOrderDto {
  @ApiProperty({
    example: 'user-uuid-123',
    description: 'User ID placing the order'
  })
  @IsString()
  userId: string;

  @ApiProperty({
    example: ['product-1', 'product-2'],
    description: 'Array of product IDs in order'
  })
  @IsArray()
  productIds: string[];

  @ApiProperty({
    example: 1500.00,
    description: 'Total order amount'
  })
  @IsNumber()
  @Min(0)
  totalAmount: number;

  @ApiProperty({
    example: 'pending',
    description: 'Order status',
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
    required: false
  })
  @IsString()
  @IsOptional()
  status?: string;

  @ApiProperty({
    example: 'Ship to address...',
    description: 'Shipping address',
    required: false
  })
  @IsString()
  @IsOptional()
  shippingAddress?: string;
}
