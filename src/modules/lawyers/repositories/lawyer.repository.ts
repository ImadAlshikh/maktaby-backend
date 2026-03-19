import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateLawyerDto } from '../dtos/lawyer.create.dto';

@Injectable()
export class LawyerRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(data: CreateLawyerDto, tenantId: string) {
    const userData = data.user;

    return this.prismaService.lawyer.create({
      data: {
        user: {
          create: {
            ...userData,
            tenantUsers: {
              create: {
                tenantId,
                role: 'LAWYER',
              },
            },
          },
        },
      },
      include: {
        user: { include: { tenantUsers: true } },
      },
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
            id: true, title: true, caseNumber: true, status: true, category: true,
            client: { include: { user: { select: { name: true, surname: true } } } },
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
      where: { tenantUsers: { every: { tenantId, role: 'LAWYER' } } },
    });
  }
}
