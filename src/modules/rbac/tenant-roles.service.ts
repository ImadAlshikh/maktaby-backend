import { Injectable } from '@nestjs/common';
import { TenantRoleRepository } from './repositories/tenant-role.repository';

@Injectable()
export class TenantRolesService {
  constructor(private readonly roleRepo: TenantRoleRepository) {}

  create(name: string, tenantId: string) {
    return this.roleRepo.create(name, tenantId);
  }

  assignPermission(permissionId: string, roleId: string) {
    return this.roleRepo.assignPermission(permissionId, roleId);
  }

  removePermission(permissionId: string, roleId: string) {
    return this.roleRepo.removePermission(permissionId, roleId);
  }

  getAll(tenantId: string) {
    return this.roleRepo.getAllByTenant(tenantId);
  }

  getById(id: string) {
    return this.roleRepo.getById(id);
  }

  delete(id: string) {
    return this.roleRepo.delete(id);
  }
}
