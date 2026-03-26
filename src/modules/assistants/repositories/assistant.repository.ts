import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAssistantDto } from '../dtos/assistant.create.dto';

@Injectable()
export class AssistantRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(data: CreateAssistantDto, tenantId: string) {
    const userData = data.user;
    const { roleId, ...user } = userData;

    return this.prismaService.$transaction(async (tx) => {
      const assistant = await tx.assistant.create({
        data: {
          user: {
            connectOrCreate: {
              where: { email: user.email },
              create: { ...userData },
            },
          },
        },
      });

      const tenantUser = await tx.tenantUser.create({
        data: { userId: assistant.userId, tenantId: tenantId },
      });

      const tenantUserRole = await tx.tenantUserRole.create({
        data: { tenantId: tenantId, userId: assistant.userId, roleId: roleId },
      });

      return assistant;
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
        user: {
          include: {
            tenantUsers: true,
            caseAssignments: {
              include: {
                case: {
                  select: {
                    id: true,
                    title: true,
                    caseNumber: true,
                    status: true,
                    category: true,
                  },
                },
              },
            },
          },
        },
      },
    });
  }

  async update(id: string, data: any) {
    const assistant = await this.prismaService.assistant.findUnique({
      where: { id },
    });

    if (!assistant) return null;

    return this.prismaService.user.update({
      where: { id: assistant.userId },
      data: data,
    });
  }
}
