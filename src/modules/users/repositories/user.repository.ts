import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UserRepository {
  constructor(private readonly prismaService: PrismaService) {}

  getUserByEmail(email: string) {
    return this.prismaService.user.findUnique({
      where: { email },
      include: { tenantUsers: { include: { tenant: true } } },
    });
  }

  getUserByEmailAndTenant(email: string, tenantId: string) {
    return this.prismaService.user.findUnique({
      where: { email },
      include: {
        tenantUsers: {
          where: { tenantId: tenantId },
          include: {
            tenant: true,
            tenantRoles: {
              select: { role: { select: { id: true, name: true } } },
            },
          },
        },
      },
    });
  }

  async getById(userId: string) {
    return this.prismaService.user.findUnique({
      where: { id: userId },
      include: { tenantUsers: true },
    });
  }
}
