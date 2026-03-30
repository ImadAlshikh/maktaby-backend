import { ForbiddenException, Injectable } from '@nestjs/common';

import Handlebars from 'handlebars';
import { TemplateRepository } from './repositories/template.repository';
import { CreateTemplateDto } from './dtos/template.create.dto';

@Injectable()
export class TemplatesService {
  constructor(private readonly templateRepo: TemplateRepository) {}

  create(data: CreateTemplateDto) {
return this.templateRepo.create(data)
  }

  async getByKey(tenantId: string, key: string) {
    let { template, override } = await this.templateRepo.getByKey(
      tenantId,
      key,
    );

    if (!template?.body) {
      throw new ForbiddenException('Template not found');
    }
    const res = {
      id: override?.tenantId || template.id,
      body: override?.body || template.body,
      subject: override?.subject || template.subject,
      key: override?.key || template.key,
    };

    return res;
  }

  compile(template: any, data: any) {
    const body = Handlebars.compile(template.body);
    const subject = Handlebars.compile(template.subject);
    return { body: body(data), subject: subject(data) };
  }
}
