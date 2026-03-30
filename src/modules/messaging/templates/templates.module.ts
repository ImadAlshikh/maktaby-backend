import { Module } from '@nestjs/common';
import { TemplateRepository } from './repositories/template.repository';
import { TemplatesService } from './templates.service';
import { TemplatesController } from './templates.controller';

@Module({
  providers: [TemplateRepository, TemplatesService],
  controllers: [TemplatesController],
})
export class TemplatesModule {}
