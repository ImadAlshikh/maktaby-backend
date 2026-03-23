import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ClientsService } from './clients.service';
import { CreateClientDto } from './dtos/client.create.dto';
import { TenantJwtAuthGuard } from '../auth/guards/tenant-jwt-auth.guard';

@UseGuards(TenantJwtAuthGuard)
@Controller('clients')
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @Post()
  create(@Body() data: CreateClientDto, @Req() req: any) {
    return this.clientsService.create(data, req.user.tenantId);
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.clientsService.getById(id);
  }

  @Get('by-tenant/:id')
  getByTenant(@Param('id') id: string) {
    return this.clientsService.getByTenant(id);
  }
}
