import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateClientDto } from '../dtos/client.create.dto';

@Injectable()
export class ClientRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(data: CreateClientDto, tenantId: string) {
    return this.prismaService.client.create({
      data: { ...data, tenantId },
    });
  }

  async getById(id: string, tenantId?: string) {
    return this.prismaService.client.findUnique({
      where: { id },
      include: {
        cases: {
          select: {
            id: true,
            title: true,
            caseNumber: true,
            status: true,
            category: true,
            createdAt: true,
          },
        },
      },
    });
  }

  async getByTenant(tenantId: string) {
    return this.prismaService.client.findMany({
      where: { tenantId },
    });
  }

  async getByEmailAndTenant(email: string, tenantId: string) {
    return this.prismaService.client.findUnique({
      where: { tenantId_email: { tenantId, email } },
    });
  }

  async update(id: string, data: any) {
    return this.prismaService.client.update({
      where: { id },
      data: data,
    });
  }
}
