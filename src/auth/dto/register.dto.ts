import { IsString, IsOptional, MinLength, IsEmail } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class Register{
    @ApiProperty({ 
        example: 'user@example.com',
        description: 'User email address'
    })
    @IsEmail()
    email: string;

    @ApiProperty({ 
        example: 'password123',
        description: 'User password (minimum 8 characters)',
        minLength: 8
    })
    @IsString()
    @MinLength(8)
    password: string;

    @ApiProperty({ 
        example: 'customer',
        description: 'User role (admin, manager, user, customer)',
        enum: ['admin', 'manager', 'user', 'customer'],
        default: 'customer'
    })
    @IsString()
    @IsOptional()
    role?: string;
}