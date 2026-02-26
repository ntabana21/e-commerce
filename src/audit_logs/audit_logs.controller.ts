import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { AuditLogsService } from './audit_logs.service';
import { CreateAuditLogDto } from './dto/create-audit_log.dto';
import { UpdateAuditLogDto } from './dto/update-audit_log.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt.guard';
import { RolesGuard } from 'src/auth/guards/role.auth';
import { Roles } from 'src/auth/decorators/roles.decorator';

@ApiTags('Audit Logs')
@Controller('audit-logs')
export class AuditLogsController {
  constructor(private readonly auditLogsService: AuditLogsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth('Bearer')
  @ApiOperation({ 
    summary: 'Create audit log',
    description: 'Creates a new audit log entry (Admin only)'
  })
  @ApiResponse({ status: 201, description: 'Audit log created successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin access required' })
  create(@Body() createAuditLogDto: CreateAuditLogDto) {
    return this.auditLogsService.create(createAuditLogDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'manager')
  @ApiBearerAuth('Bearer')
  @ApiOperation({ 
    summary: 'Get all audit logs',
    description: 'Retrieves all audit logs (Admin and Manager only)'
  })
  @ApiResponse({ status: 200, description: 'List of audit logs' })
  @ApiResponse({ status: 403, description: 'Forbidden - insufficient permissions' })
  findAll() {
    return this.auditLogsService.findAll();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'manager')
  @ApiBearerAuth('Bearer')
  @ApiParam({ name: 'id', description: 'Audit Log ID' })
  @ApiOperation({ 
    summary: 'Get audit log by ID',
    description: 'Retrieves an audit log by ID (Admin and Manager only)'
  })
  @ApiResponse({ status: 200, description: 'Audit log details' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - insufficient permissions' })
  @ApiResponse({ status: 404, description: 'Audit log not found' })
  findOne(@Param('id') id: string) {
    return this.auditLogsService.findOne(+id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth('Bearer')
  @ApiParam({ name: 'id', description: 'Audit Log ID' })
  @ApiOperation({ 
    summary: 'Update audit log',
    description: 'Updates an audit log (Admin only)'
  })
  @ApiResponse({ status: 200, description: 'Audit log updated successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin access required' })
  @ApiResponse({ status: 404, description: 'Audit log not found' })
  update(@Param('id') id: string, @Body() updateAuditLogDto: UpdateAuditLogDto) {
    return this.auditLogsService.update(+id, updateAuditLogDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth('Bearer')
  @ApiParam({ name: 'id', description: 'Audit Log ID' })
  @ApiOperation({ 
    summary: 'Delete audit log',
    description: 'Deletes an audit log (Admin only)'
  })
  @ApiResponse({ status: 200, description: 'Audit log deleted successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin access required' })
  @ApiResponse({ status: 404, description: 'Audit log not found' })
  remove(@Param('id') id: string) {
    return this.auditLogsService.remove(+id);
  }
}
