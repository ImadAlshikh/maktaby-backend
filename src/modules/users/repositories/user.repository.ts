import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UserRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async getUserByEmail(email: string) {
    return this.prismaService.user.findUnique({
      where: { email },
      include: { tenantUsers: { include: { tenant: true } } },
    });
  }

  async getById(userId: string) {
    return this.prismaService.user.findUnique({
      where: { id: userId },
      include: { tenantUsers: true },
    });
  }
}
