import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class TenantRepository {
  constructor(private readonly prismaService: PrismaService) {}

  create(data: Prisma.TenantUncheckedCreateInput) {
    return this.prismaService.tenant.create({
      data,
    });
  }

  getAll() {
    return this.prismaService.tenant.findMany();
  }
}
