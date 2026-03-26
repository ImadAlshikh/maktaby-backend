import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class TenantRoleRepository {
  constructor(private readonly prismaService: PrismaService) {}

  create(name: string, tenantId: string) {
    return this.prismaService.tenantRole.create({
      data: { name: name, tenantId: tenantId },
    });
  }

  delete(id: string) {
    return this.prismaService.tenantRole.delete({
      where: { id: id },
    });
  }

  assignPermission(permissionId: string, roleId: string) {
    return this.prismaService.tenantRolePermission.create({
      data: { permissionId: permissionId, roleId: roleId },
    });
  }

  getAllByTenant(tenantId: string) {
    return this.prismaService.tenantRole.findMany({
      where: { tenantId },
      include: {
        permissions: { include: { permission: true } },
        _count: { select: { users: true } },
      },
    });
  }

  getById(id: string) {
    return this.prismaService.tenantRole.findUnique({
      where: { id },
      include: {
        permissions: { include: { permission: true } },
        _count: { select: { users: true } },
      },
    });
  }

  removePermission(permissionId: string, roleId: string) {
    return this.prismaService.tenantRolePermission.delete({
      where: { roleId_permissionId: { roleId, permissionId } },
    });
  }
}
