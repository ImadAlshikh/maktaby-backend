import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class LawyerRepository {
  constructor(private readonly prismaService: PrismaService) {}

  create(data: Prisma.LawyerUncheckedCreateInput) {
    return this.prismaService.lawyer.create({ data });
  }

  getAll() {
    return this.prismaService.lawyer.findMany();
  }

  getById(id: string) {
    return this.prismaService.lawyer.findUnique({ where: { id } });
  }
}
