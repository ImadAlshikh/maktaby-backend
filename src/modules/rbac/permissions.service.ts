import { Injectable } from '@nestjs/common';
import { PermissionRepository } from './repositories/permission.repository';

@Injectable()
export class PermissionsService {
  constructor(private readonly permissionRepo: PermissionRepository) {}

  create(key: string) {
    return this.permissionRepo.create(key);
  }

  hasPermission(
    userId: string,
    tenantId: string,
    requiredPermissions: string[],
  ) {
    return this.permissionRepo.hasPermission(
      userId,
      tenantId,
      requiredPermissions,
    );
  }

  delete(id:string){
    return this.permissionRepo.delete(id)
  }
}
