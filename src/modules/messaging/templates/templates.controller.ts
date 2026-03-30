import { Body, Controller, Post } from '@nestjs/common';

import { TemplatesService } from './templates.service';
import { CreateTemplateDto } from './dtos/template.create.dto';

@Controller('templates')
export class TemplatesController {
  constructor(private readonly templatesService: TemplatesService) {}

  @Post()
  create(@Body() data: CreateTemplateDto) {
    return this.templatesService.create(data);
  }
}
