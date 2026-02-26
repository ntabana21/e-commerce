import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, Min, IsEnum } from 'class-validator';

export class CreatePaymentDto {
  @ApiProperty({
    example: 'order-uuid-123',
    description: 'Order ID for payment'
  })
  @IsString()
  orderId: string;

  @ApiProperty({
    example: 1500.00,
    description: 'Payment amount'
  })
  @IsNumber()
  @Min(0)
  amount: number;

  @ApiProperty({
    example: 'credit_card',
    description: 'Payment method',
    enum: ['credit_card', 'debit_card', 'bank_transfer', 'paypal']
  })
  @IsString()
  paymentMethod: string;

  @ApiProperty({
    example: 'completed',
    description: 'Payment status',
    enum: ['pending', 'completed', 'failed', 'refunded'],
    required: false
  })
  @IsString()
  @IsOptional()
  status?: string;

  @ApiProperty({
    example: 'TXN123456789',
    description: 'Transaction ID',
    required: false
  })
  @IsString()
  @IsOptional()
  transactionId?: string;
}
