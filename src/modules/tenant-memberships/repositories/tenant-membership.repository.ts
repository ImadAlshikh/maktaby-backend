import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AddMemberDto } from '../dtos/add-member.dto';
import { Prisma, UserRole } from '@prisma/client';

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
}
