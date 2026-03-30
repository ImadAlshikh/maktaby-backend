import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { TemplatesService } from '../templates/templates.service';
import { SendMailTemplateDto } from './dtos/mail-template.send.dto';
import { SendMailDto } from './dtos/mail.send.dto';

@Injectable()
export class EmailService {
  private transporter: any;
  constructor(
    private readonly configService: ConfigService,
    private readonly templateService: TemplatesService,
  ) {
    this.transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: configService.get<string>('GMAIL_USER'),
        pass: configService.get<string>('GMAIL_APP_PASS'),
      },
    });
  }

  async sendMail(data: SendMailDto) {
    return this.transporter.sendMail({
      from: `"MAKTABY" ${this.configService.get<string>('GMAIL_USER')}`,
      to: data.to,
      subject: data.subject,
      html: data.body,
    });
  }

  async sendTemplateMail(data: SendMailTemplateDto) {
    const template = await this.templateService.getByKey(
      data.tenantId,
      data.key,
    );

    const compiled = this.templateService.compile(template, data.data);

    const mail = await this.transporter.sendMail({
      from: `"MAKTABY" ${this.configService.get<string>('GMAIL_USER')}`,
      to: data.to,
      subject: compiled.subject,
      html: compiled.body,
    });

    return mail;
  }
}
