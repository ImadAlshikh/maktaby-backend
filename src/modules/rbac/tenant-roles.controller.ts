import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { TenantRolesService } from './tenant-roles.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RequiredPermissionsGuard } from '../auth/guards/required-permissions.guard';
import { RequiredPermissions } from '../auth/decorators/required-permissions.decorator';
import { TenantPermission } from '../auth/constants/tenant-permission.constants';

@UseGuards(JwtAuthGuard, RequiredPermissionsGuard)
@Controller('tenant-roles')
export class TenantRolesController {
  constructor(private readonly rolesService: TenantRolesService) {}

  @RequiredPermissions(TenantPermission.ROLE.CREATE)
  @Post()
  create(@Body('name') name: string, @Request() req: any) {
    return this.rolesService.create(name, req.user.tenantId);
  }

  @RequiredPermissions(TenantPermission.ROLE.READ)
  @Get()
  getAll(@Request() req: any) {
    return this.rolesService.getAll(req.user.tenantId);
  }

  // check admin.id
  @RequiredPermissions(TenantPermission.ROLE.READ)
  @Get(':id')
  getById(@Param('id') id: string) {
    return this.rolesService.getById(id);
  }

  // check admin.id
  @RequiredPermissions(TenantPermission.ROLE.DELETE)
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.rolesService.delete(id);
  }

  @RequiredPermissions(TenantPermission.ROLE.UPDATE)
  @Post(':id/permissions')
  assignPermission(
    @Param('id') roleId: string,
    @Body('permissionId') permissionId: string,
  ) {
    return this.rolesService.assignPermission(permissionId, roleId);
  }

  @RequiredPermissions(TenantPermission.ROLE.UPDATE)
  @Delete(':id/permissions/:permId')
  removePermission(
    @Param('id') roleId: string,
    @Param('permId') permId: string,
  ) {
    return this.rolesService.removePermission(permId, roleId);
  }
}
