import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class TaskRepository {
  constructor(private readonly prismaService: PrismaService) {}

  create(data){
    // return this.prismaService.task.create({

    // })
  }
}
