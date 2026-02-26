import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { CartsService } from './carts.service';
import { CreateCartDto } from './dto/create-cart.dto';
import { UpdateCartDto } from './dto/update-cart.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt.guard';
import { RolesGuard } from 'src/auth/guards/role.auth';
import { Roles } from 'src/auth/decorators/roles.decorator';

@ApiTags('Carts')
@Controller('carts')
export class CartsController {
  constructor(private readonly cartsService: CartsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'manager', 'customer')
  @ApiBearerAuth('Bearer')
  @ApiOperation({ 
    summary: 'Create a new cart',
    description: 'Creates a new shopping cart (Authenticated users)'
  })
  @ApiResponse({ status: 201, description: 'Cart created successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  create(@Body() createCartDto: CreateCartDto) {
    return this.cartsService.create(createCartDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'manager')
  @ApiBearerAuth('Bearer')
  @ApiOperation({ 
    summary: 'Get all carts',
    description: 'Retrieves all carts (Admin and Manager only)'
  })
  @ApiResponse({ status: 200, description: 'List of carts' })
  @ApiResponse({ status: 403, description: 'Forbidden - insufficient permissions' })
  findAll() {
    return this.cartsService.findAll();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'manager', 'customer')
  @ApiBearerAuth('Bearer')
  @ApiParam({ name: 'id', description: 'Cart ID' })
  @ApiOperation({ 
    summary: 'Get cart by ID',
    description: 'Retrieves a cart by ID (Authenticated users)'
  })
  @ApiResponse({ status: 200, description: 'Cart details' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 404, description: 'Cart not found' })
  findOne(@Param('id') id: string) {
    return this.cartsService.findOne(+id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'manager', 'customer')
  @ApiBearerAuth('Bearer')
  @ApiParam({ name: 'id', description: 'Cart ID' })
  @ApiOperation({ 
    summary: 'Update a cart',
    description: 'Updates a cart (Authenticated users)'
  })
  @ApiResponse({ status: 200, description: 'Cart updated successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 404, description: 'Cart not found' })
  update(@Param('id') id: string, @Body() updateCartDto: UpdateCartDto) {
    return this.cartsService.update(+id, updateCartDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'manager', 'customer')
  @ApiBearerAuth('Bearer')
  @ApiParam({ name: 'id', description: 'Cart ID' })
  @ApiOperation({ 
    summary: 'Delete a cart',
    description: 'Deletes a cart (Authenticated users)'
  })
  @ApiResponse({ status: 200, description: 'Cart deleted successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 404, description: 'Cart not found' })
  remove(@Param('id') id: string) {
    return this.cartsService.remove(+id);
  }
}
