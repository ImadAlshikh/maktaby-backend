import { Body, Controller, Post } from '@nestjs/common';
import { EmailService } from './email.service';
import { SendMailTemplateDto } from './dtos/mail-template.send.dto';
import { SendMailDto } from './dtos/mail.send.dto';

@Controller('email')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @Post()
  sendMail(@Body() data: SendMailDto) {
    return this.emailService.sendMail(data);
  }

  @Post('template')
  sendTemplateMail(@Body() data: SendMailTemplateDto) {
    console.log(data);
    return this.emailService.sendTemplateMail(data);
  }
}
