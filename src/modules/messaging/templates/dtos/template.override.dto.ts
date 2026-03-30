import { IsOptional, IsString, IsUUID } from 'class-validator';

export class OverrideTemplateDto {
  @IsUUID()
  templateId: string;
  @IsUUID()
  tenantId: string;
  @IsString()
  key: string;
  @IsOptional()
  @IsString()
  body?: string;
  @IsOptional()
  @IsString()
  subject?: string;
}
