import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { TemplateService } from './template.service';

@Injectable()
export class EmailService {
  private transporter: any;
  constructor(
    private readonly configService: ConfigService,
    private readonly templateService: TemplateService,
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

  async sendMail(to: string, subject: string, html: string) {
    const info = await this.transporter.sendMail({
      from: `"MAKTABY" ${this.configService.get<string>('GMAIL_USER')}`,
      to,
      subject,
      html,
    });
  }

  async sendWelcomeMail(user: { name: string; email: string }) {
    const html = this.templateService.compile('welcome', user);
    const info = await this.transporter.sendMail({
      from: `"MAKTABY" ${this.configService.get<string>('GMAIL_USER')}`,
      to: user.email,
      subject: 'Welcom',
      html,
    });
    return info;
  }
}
