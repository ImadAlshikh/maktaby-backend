import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { RequiredPermissions } from '../auth/decorators/required-permissions.decorator';
import { PermissionsService } from './permissions.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionType } from '@prisma/client';
import { SystemPermission } from '../auth/constants/system-permission.constants';

@UseGuards(JwtAuthGuard)
@Controller('permissions')
export class PermissionsController {
  constructor(private readonly permissionsService: PermissionsService) {}

  @Get(':type')
  getByType(@Param('type') type: PermissionType) {
    return this.permissionsService.getByType(
      type.toString().toUpperCase() as PermissionType,
    );
  }

  @RequiredPermissions(SystemPermission.PERMISSION.CREATE)
  @Post()
  create(@Body('key') key: string) {
    return this.permissionsService.create(key);
  }
}
