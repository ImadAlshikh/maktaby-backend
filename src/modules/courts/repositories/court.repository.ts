import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCourtDto } from '../dtos/court.create.dto';

@Injectable()
export class CourtRepository {
  constructor(private readonly prismaService: PrismaService) {}

  create(data: CreateCourtDto) {
    return this.prismaService.court.create({ data });
  }

  findAll() {
    return this.prismaService.court.findMany();
  }

  findById(id: string) {
    return this.prismaService.court.findUnique({ where: { id } });
  }
}
