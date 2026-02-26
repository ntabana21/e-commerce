import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class CreateAuditLogDto {
  @ApiProperty({
    example: 'user-uuid-123',
    description: 'User who performed the action'
  })
  @IsString()
  userId: string;

  @ApiProperty({
    example: 'CREATE',
    description: 'Action performed',
    enum: ['CREATE', 'READ', 'UPDATE', 'DELETE', 'LOGIN', 'LOGOUT']
  })
  @IsString()
  action: string;

  @ApiProperty({
    example: 'products',
    description: 'Resource type affected'
  })
  @IsString()
  resource: string;

  @ApiProperty({
    example: 'product-uuid-123',
    description: 'Resource ID affected'
  })
  @IsString()
  resourceId: string;

  @ApiProperty({
    example: 'Created new product: Laptop',
    description: 'Description of the action',
    required: false
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    example: '192.168.1.1',
    description: 'IP address of the user',
    required: false
  })
  @IsString()
  @IsOptional()
  ipAddress?: string;

  @ApiProperty({
    example: 'success',
    description: 'Action status',
    enum: ['success', 'failed', 'pending'],
    required: false
  })
  @IsString()
  @IsOptional()
  status?: string;
}
