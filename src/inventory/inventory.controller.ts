import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { InventoryService } from './inventory.service';
import { CreateInventoryDto } from './dto/create-inventory.dto';
import { UpdateInventoryDto } from './dto/update-inventory.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt.guard';
import { RolesGuard } from 'src/auth/guards/role.auth';
import { Roles } from 'src/auth/decorators/roles.decorator';

@ApiTags('Inventory')
@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'manager')
  @ApiBearerAuth('Bearer')
  @ApiOperation({ 
    summary: 'Create inventory item',
    description: 'Creates a new inventory item (Admin and Manager only)'
  })
  @ApiResponse({ status: 201, description: 'Inventory item created successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - insufficient permissions' })
  create(@Body() createInventoryDto: CreateInventoryDto) {
    return this.inventoryService.create(createInventoryDto);
  }

  @Get()
  @ApiOperation({ 
    summary: 'Get all inventory items',
    description: 'Retrieves all inventory items (Public)'
  })
  @ApiResponse({ status: 200, description: 'List of inventory items' })
  findAll() {
    return this.inventoryService.findAll();
  }

  @Get(':id')
  @ApiParam({ name: 'id', description: 'Inventory ID' })
  @ApiOperation({ 
    summary: 'Get inventory item by ID',
    description: 'Retrieves an inventory item by ID (Public)'
  })
  @ApiResponse({ status: 200, description: 'Inventory item details' })
  @ApiResponse({ status: 404, description: 'Inventory item not found' })
  findOne(@Param('id') id: string) {
    return this.inventoryService.findOne(+id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'manager')
  @ApiBearerAuth('Bearer')
  @ApiParam({ name: 'id', description: 'Inventory ID' })
  @ApiOperation({ 
    summary: 'Update inventory item',
    description: 'Updates an inventory item (Admin and Manager only)'
  })
  @ApiResponse({ status: 200, description: 'Inventory item updated successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - insufficient permissions' })
  @ApiResponse({ status: 404, description: 'Inventory item not found' })
  update(@Param('id') id: string, @Body() updateInventoryDto: UpdateInventoryDto) {
    return this.inventoryService.update(+id, updateInventoryDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'manager')
  @ApiBearerAuth('Bearer')
  @ApiParam({ name: 'id', description: 'Inventory ID' })
  @ApiOperation({ 
    summary: 'Delete inventory item',
    description: 'Deletes an inventory item (Admin and Manager only)'
  })
  @ApiResponse({ status: 200, description: 'Inventory item deleted successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - insufficient permissions' })
  @ApiResponse({ status: 404, description: 'Inventory item not found' })
  remove(@Param('id') id: string) {
    return this.inventoryService.remove(+id);
  }
}
