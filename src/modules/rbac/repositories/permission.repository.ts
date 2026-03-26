import { Injectable } from '@nestjs/common';
import { PermissionType } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class PermissionRepository {
  constructor(private readonly prismaService: PrismaService) {}

  findByType(type: PermissionType) {
    return this.prismaService.permission.findMany({
      where: { type: type },
      orderBy: { key: 'asc' },
    });
  }

  create(key: string) {
    return this.prismaService.permission.create({
      data: { key: key },
    });
  }

  delete(id: string) {
    return this.prismaService.permission.delete({ where: { id: id } });
  }

  async hasPermission(
    userId: string,
    tenantId: string,
    requiredPermissions: string[],
  ) {
    const tenantUser = await this.prismaService.tenantUser.findUnique({
      where: { tenantId_userId: { tenantId, userId } },
      include: {
        user: {
          include: {
            systemRoles: {
              include: {
                role: {
                  include: { permissions: { include: { permission: true } } },
                },
              },
            },
          },
        },
        tenantRoles: {
          include: {
            role: {
              include: { permissions: { include: { permission: true } } },
            },
          },
        },
      },
    });

    const tenantPermissions = tenantUser?.tenantRoles.flatMap((tr) =>
      tr.role.permissions.map((pr) => pr.permission.key),
    );

    const systemPermissions = tenantUser?.user.systemRoles.flatMap((sr) =>
      sr.role.permissions.map((pr) => pr.permission.key),
    );

    const hasPermission = requiredPermissions.every(
      (rp) =>
        tenantPermissions?.includes(rp) || systemPermissions?.includes(rp),
    );

    return hasPermission;
  }
}
