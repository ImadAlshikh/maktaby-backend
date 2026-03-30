import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTemplateDto } from '../dtos/template.create.dto';
import { OverrideTemplateDto } from '../dtos/template.override.dto';

@Injectable()
export class TemplateRepository {
  constructor(private readonly prismaService: PrismaService) {}

  create(data: CreateTemplateDto) {
    return this.prismaService.template.create({
      data,
    });
  }

  override(data: OverrideTemplateDto) {
    return this.prismaService.templateOverride.create({
      data,
    });
  }

  async getByKey(tenantId: string, key: string) {
    const template = await this.prismaService.template.findUnique({
      where: { key },
    });

    const override = await this.prismaService.templateOverride.findUnique({
      where: { tenantId_key: { tenantId, key } },
    });

    return { template, override };
  }
}
