import { IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';
import { CaseCategory, CaseStatus } from '@prisma/client';

export class UpdateCaseDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(CaseStatus)
  status?: CaseStatus;

  @IsOptional()
  @IsUUID()
  categoryId?: string;

  @IsOptional()
  @IsUUID()
  courtId?: string;

  @IsOptional()
  @IsString()
  // defendantId?: string;
  defendant?: string;
}
