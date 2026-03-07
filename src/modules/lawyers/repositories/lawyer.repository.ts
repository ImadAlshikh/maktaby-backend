import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateLawyerDto } from '../dtos/create-lawyer.dto';

@Injectable()
export class LawyerRepository {
  constructor(private readonly prismaService: PrismaService) {}

  create(data: CreateLawyerDto) {
    return this.prismaService.lawyer.create({
      data: {
        user: {
          create: {
            ...data.user,

            role: 'LAWYER',
          },
        },
      },
    });
  }

  getAll() {
    return this.prismaService.lawyer.findMany();
  }

  getById(id: string) {
    return this.prismaService.lawyer.findUnique({ where: { id } });
  }
}
