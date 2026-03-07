import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateClientDto } from '../dtos/create-client.dto';

@Injectable()
export class ClientRepository {
  constructor(private readonly prismaService: PrismaService) {}

  create(data: CreateClientDto) {
    return this.prismaService.client.create({
      data: { user: { create: { ...data.user, role: 'CLIENT' } } },
    });
  }

  getById(id: string) {
    return this.prismaService.client.findUnique({ where: { id } });
  }

  getByTenant(id: string) {
    return this.prismaService.client.findMany({
      where: { user: { tenantId: id } },
    });
  }
}
