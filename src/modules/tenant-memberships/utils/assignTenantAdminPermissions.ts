import { Prisma, PrismaClient } from '@prisma/client';
import { TenantPermission } from '../../auth/constants/tenant-permission.constants';

export async function assignTenantAdminPermissions(
  prisma: PrismaClient | Prisma.TransactionClient,
  roleId: string,
) {
  const permissionKeys = Object.values(TenantPermission).flatMap((perGroup) =>
    Object.values(perGroup),
  );

  const permissions = await prisma.permission.findMany({
    where: { key: { in: permissionKeys } },
  });

  return await prisma.tenantRolePermission.createMany({
    data: permissions.map(({ id, key }) => ({ permissionId: id, roleId })),
  });
}
