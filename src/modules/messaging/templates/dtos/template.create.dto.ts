import { IsString } from 'class-validator';

export class CreateTemplateDto {
  @IsString()
  key: string;
  @IsString()
  body: string;
  @IsString()
  subject: string;
}
