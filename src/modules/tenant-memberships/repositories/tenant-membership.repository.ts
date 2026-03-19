import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AddMemberDto } from '../dtos/tenant-membership.add-member.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class TenantMembershipRepository {
  constructor(private readonly prismaService: PrismaService) {}

  addMember(data: AddMemberDto) {
    return this.prismaService.$transaction(
      async (tx: Prisma.TransactionClient) => {
        const tenant = await tx.tenant.create({
          data: { name: data.tenant.name },
        });
        const lawyer = await tx.lawyer.create({
          data: {
            user: {
              create: {
                ...data.user,
                tenantUsers: {
                  create: {
                    role: 'ADMIN',
                    tenantId: tenant.id,
                  },
                },
              },
            },
          },
        });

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
