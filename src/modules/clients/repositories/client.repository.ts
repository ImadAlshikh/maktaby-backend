import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateClientDto } from '../dtos/client.create.dto';

@Injectable()
export class ClientRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(data: CreateClientDto, tenantId: string) {
    const userData = data.user;

    return this.prismaService.client.create({
      data: {
        user: {
          create: {
            ...userData,
            tenantUsers: {
              create: {
                tenantId,
                role: 'CLIENT',
              },
            },
          },
        },
      },
      include: {
        user: {
          include: { tenantUsers: true },
        },
      },
    });
  }

  async getById(id: string, tenantId?: string) {
    return this.prismaService.client.findUnique({
      where: { id },
      include: {
        user: {
          include: {
            tenantUsers: tenantId ? { where: { tenantId } } : true,
          },
        },
        cases: {
          select: { id: true, title: true, caseNumber: true, status: true, category: true, createdAt: true },
        },
      },
    });
  }

  async getByTenant(tenantId: string) {
    return this.prismaService.client.findMany({
      where: { user: { tenantUsers: { some: { tenantId } } } },
      include: {
        user: { include: { tenantUsers: { where: { tenantId } } } },
      },
    });
  }

  async getByEmailAndTenant(email: string, tenantId: string) {
    return this.prismaService.user.findUnique({
      where: { email },
      include: {
        tenantUsers: { where: { tenantId } },
        client: true,
      },
    });
  }
}
