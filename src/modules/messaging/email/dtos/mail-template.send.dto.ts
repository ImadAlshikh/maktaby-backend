import { IsEmail, IsObject, IsString, IsUUID } from 'class-validator';

export class SendMailTemplateDto {
  @IsUUID()
  tenantId: string;
  @IsString()
  key: string;
  @IsObject()
  data: any;
  @IsEmail()
  to: string;
}
