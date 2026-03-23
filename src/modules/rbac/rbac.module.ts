import { Global, Module } from '@nestjs/common';
import { PermissionsService } from './permissions.service';
import { PermissionsController } from './permissions.controller';
import { PermissionRepository } from './repositories/permission.repository';
import { TenantRoleRepository } from './repositories/tenant-role.repository';
import { TenantRolesService } from './tenant-roles.service';
import { TenantRolesController } from './tenant-roles.controller';

@Global()
@Module({
  controllers: [PermissionsController, TenantRolesController],
  providers: [
    PermissionsService,
    PermissionRepository,
    TenantRoleRepository,
    TenantRolesService,
  ],
  exports: [PermissionsService],
})
export class RbacModule {}
