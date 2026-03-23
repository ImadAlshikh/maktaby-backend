import { Body, Controller, Post } from '@nestjs/common';
import { RequiredPermissions } from '../auth/decorators/required-permissions.decorator';
import { PermissionsService } from './permissions.service';

@Controller('permissions')
export class PermissionsController {
  constructor(private readonly permissionsService: PermissionsService) {}

  @RequiredPermissions('permission:create')
  @Post()
  create(@Body('key') key: string) {
return this.permissionsService.create(key)
  }
}
