import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateLawyerDto } from '../dtos/lawyer.create.dto';

@Injectable()
export class LawyerRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(data: CreateLawyerDto, tenantId: string) {
    const userData = data.user;
    const { roleId, ...user } = userData;

    return this.prismaService.$transaction(async (tx) => {
      const lawyer = await tx.lawyer.create({
        data: {
          user: {
            connectOrCreate: {
              where: { email: user.email },
              create: { ...userData },
            },
          },
        },
      });

      const tenantUser = await tx.tenantUser.create({
        data: { userId: lawyer.userId, tenantId: tenantId },
      });

      const tenantUserRole = await tx.tenantUserRole.create({
        data: { tenantId: tenantId, userId: lawyer.userId, roleId: roleId },
      });

      return lawyer;
    });
  }

  async getAllByTenant(tenantId: string) {
    return this.prismaService.lawyer.findMany({
      where: { user: { tenantUsers: { some: { tenantId } } } },
      include: { user: { include: { tenantUsers: { where: { tenantId } } } } },
    });
  }

  async getById(id: string, tenantId?: string) {
    return this.prismaService.lawyer.findUnique({
      where: { id },
      include: {
        user: {
          include: tenantId
            ? { tenantUsers: { where: { tenantId } } }
            : { tenantUsers: true },
        },
        cases: {
          select: {
            id: true,
            title: true,
            caseNumber: true,
            status: true,
            category: true,
            client: true,
          },
        },
      },
    });
  }

  async getByEmailAndTenant(email: string, tenantId: string) {
    return this.prismaService.user.findUnique({
      where: { email },
      include: {
        tenantUsers: { where: { tenantId } },
        lawyer: true,
      },
    });
  }

  getAll(tenantId: string) {
    return this.prismaService.user.findMany({
      where: {
        tenantUsers: {
          some: { tenantId, user: { lawyer: { isNot: undefined } } },
        },
      },
    });
  }
}
