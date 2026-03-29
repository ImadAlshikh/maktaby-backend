import { Module } from '@nestjs/common';
import { EmailService } from './email.service';
import { TemplateService } from './template.service';

@Module({
  providers: [TemplateService, EmailService],
  exports: [EmailService],
})
export class EmailModule {}
