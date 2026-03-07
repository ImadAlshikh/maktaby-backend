import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ClientRepository {
  constructor(private readonly prismaService: PrismaService) {}

  create(data: Prisma.ClientUncheckedCreateInput) {
    return this.prismaService.client.create({ data });
  }

  getById(id: string) {
    return this.prismaService.client.findUnique({ where: { id } });
  }

  getByTenant(id: string) {
    return this.prismaService.client.findMany({ where: { tenantId: id } });
  }
}
