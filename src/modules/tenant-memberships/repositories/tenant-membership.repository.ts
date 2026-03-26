import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AddMemberDto } from '../dtos/tenant-membership.add-member.dto';
import { Prisma } from '@prisma/client';
import { assignTenantAdminPermissions } from '../utils/assignTenantAdminPermissions';

@Injectable()
export class TenantMembershipRepository {
  constructor(private readonly prismaService: PrismaService) {}

  addMember(data: AddMemberDto) {
    return this.prismaService.$transaction(
      async (tx: Prisma.TransactionClient) => {
        const tenant = await tx.tenant.create({
          data: { name: data.tenant.name },
        });

        const adminRole = await tx.tenantRole.create({
          data: {
            name: 'ADMIN',
            tenantId: tenant.id,
          },
        });

        const user = await tx.user.upsert({
          where: { email: data.user.email },
          update: {
            ...data.user,
          },
          create: {
            ...data.user,
          },
        });

        const lawyer = await tx.lawyer.upsert({
          where: { userId: user.id },
          update: {},
          create: {
            userId: user.id,
          },
        });

        const tenantUser = await tx.tenantUser.upsert({
          where: {
            tenantId_userId: {
              tenantId: tenant.id,
              userId: lawyer.userId,
            },
          },
          update: { isOwner: true },
          create: {
            tenantId: tenant.id,
            userId: lawyer.userId,
            isOwner: true,
          },
        });

        const tenantUserRole = await tx.tenantUserRole.create({
          data: {
            tenantId: tenant.id,
            userId: lawyer.userId,
            roleId: adminRole.id,
          },
        });

        const assignPermissions = await assignTenantAdminPermissions(
          tx,
          adminRole.id,
        );

        return tenant;
      },
    );
  }

  getMembersByTenant(tenantId: string) {
    return this.prismaService.tenantUser.findMany({
      where: { tenantId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            surname: true,
            email: true,
            phone: true,
            identityNo: true,
          },
        },
      },
      orderBy: { user: { name: 'asc' } },
    });
  }
}
