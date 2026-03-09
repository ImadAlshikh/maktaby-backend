import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateLawyerDto } from '../dtos/create-lawyer.dto';

@Injectable()
export class LawyerRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(data: CreateLawyerDto) {
    const { tenantId, ...userData } = data.user;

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

  getAll() {}
}
