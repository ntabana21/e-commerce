import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsArray, IsOptional } from 'class-validator';

export class CreateCartDto {
  @ApiProperty({
    example: 'user-uuid-123',
    description: 'User ID associated with cart'
  })
  @IsString()
  userId: string;

  @ApiProperty({
    example: ['product-1', 'product-2'],
    description: 'Array of product IDs in cart',
    required: false
  })
  @IsArray()
  @IsOptional()
  productIds?: string[];

  @ApiProperty({
    example: 'active',
    description: 'Cart status',
    enum: ['active', 'abandoned', 'completed'],
    required: false
  })
  @IsString()
  @IsOptional()
  status?: string;
}
