import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { SendMailDto } from './dtos/mail.send.dto';

@Injectable()
export class EmailService {
  private transporter: any;
  constructor(
    private readonly configService: ConfigService,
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
}
