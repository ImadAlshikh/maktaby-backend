import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class CaseRepository {
  constructor(private readonly prismaService: PrismaService) {}

  create(data: Prisma.CaseUncheckedCreateInput) {
    return this.prismaService.case.create({
      data,
    });
  }

  getByTenant(id: string) {
    return this.prismaService.case.findMany({ where: { tenantId: id } });
  }
}
