import { Module } from '@nestjs/common';
import { EmailService } from './email.service';
import { TemplatesService } from '../templates/templates.service';
import { TemplateRepository } from '../templates/repositories/template.repository';
import { EmailController } from './email.controller';

@Module({
  providers: [TemplateRepository, TemplatesService, EmailService],
  exports: [EmailService],
  controllers: [EmailController],
})
export class EmailModule {}
