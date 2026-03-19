import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAssistantDto } from '../dtos/assistant.create.dto';

@Injectable()
export class AssistantRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(data: CreateAssistantDto, tenantId: string) {
    const userData = data.user;
    return this.prismaService.assistant.create({
      data: {
        user: {
          create: {
            ...userData,
            tenantUsers: {
              create: { tenantId, role: 'ASSISTANT' },
            },
          },
        },
      },
      include: {
        user: { include: { tenantUsers: true } },
      },
    });
  }

  async getAllByTenant(tenantId: string) {
    return this.prismaService.assistant.findMany({
      where: { user: { tenantUsers: { some: { tenantId } } } },
      include: {
        user: { include: { tenantUsers: { where: { tenantId } } } },
      },
    });
  }

  async getById(id: string) {
    return this.prismaService.assistant.findUnique({
      where: { id },
      include: {
        user: { include: { tenantUsers: true } },
        caseAssignments: {
          include: {
            case: { select: { id: true, title: true, caseNumber: true, status: true, category: true } },
          },
        },
      },
    });
  }
}
