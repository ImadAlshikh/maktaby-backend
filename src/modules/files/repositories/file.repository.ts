import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class FileRepository {
  constructor(private readonly prismaService: PrismaService) {}

  upload(data: Prisma.FileUncheckedCreateInput) {
    return this.prismaService.file.create({
      data,
    });
  }

  getByCase(id: string) {
    return this.prismaService.file.findMany({ where: { caseId: id } });
  }

  delete(key: string) {
    return this.prismaService.file.delete({ where: { key } });
  }
}
