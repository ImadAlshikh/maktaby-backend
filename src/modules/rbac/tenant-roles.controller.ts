import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { TenantRolesService } from './tenant-roles.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('tenant-roles')
export class TenantRolesController {
  constructor(private readonly rolesService: TenantRolesService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  getAll(@Request() req: any) {
    return this.rolesService.getAll(req.user.tenantId);
  }
}
