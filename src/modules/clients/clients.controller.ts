import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ClientsService } from './clients.service';
import { CreateClientDto } from './dtos/client.create.dto';
import { UpdateClientDto } from './dtos/client.update.dto';
import { TenantJwtAuthGuard } from '../auth/guards/tenant-jwt-auth.guard';
import { RequiredPermissions } from '../auth/decorators/required-permissions.decorator';
import { TenantPermission } from '../auth/constants/tenant-permission.constants';

@UseGuards(TenantJwtAuthGuard)
@Controller('clients')
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @RequiredPermissions(TenantPermission.CLIENT.CREATE)
  @Post()
  create(@Body() data: CreateClientDto, @Req() req: any) {
    return this.clientsService.create(data, req.user.tenantId);
  }

  // change it to global tenant
  @RequiredPermissions(TenantPermission.CLIENT.READ)
  @Get(':id')
  getById(@Param('id') id: string) {
    return this.clientsService.getById(id);
  }

  @RequiredPermissions(TenantPermission.CLIENT.READ)
  @Get('by-tenant/:id')
  getByTenant(@Param('id') id: string) {
    return this.clientsService.getByTenant(id);
  }


  // check if admin.id is admin of tenant of resource
  @RequiredPermissions(TenantPermission.CLIENT.DELETE)
  @Patch(':id')
  update(@Param('id') id: string, @Body() data: UpdateClientDto) {
    return this.clientsService.update(id, data);
  }
}
