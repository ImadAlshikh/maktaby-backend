import { PermissionType, Prisma, PrismaClient } from '@prisma/client';
import { TenantPermission } from '../../src/modules/auth/constants/tenant-permission.constants';
import { SystemPermission } from '../../src/modules/auth/constants/system-permission.constants';

export async function seedCreatePermissions(prisma: PrismaClient) {
  const tenantPermissions = Object.values(TenantPermission).flatMap(
    (perGroup) => Object.values(perGroup),
  );

  const systemPermissions = Object.values(SystemPermission).flatMap(
    (perGroup) => Object.values(perGroup),
  );

  const data: Prisma.PermissionCreateManyInput[] = [
    ...tenantPermissions.map((key) => ({
      key,
      type: PermissionType.TENANT,
    })),
    ...systemPermissions.map((key) => ({
      key,
      type: PermissionType.SYSTEM,
    })),
  ];

  return await prisma.permission.createMany({
    data,
    skipDuplicates: true,
  });
}
