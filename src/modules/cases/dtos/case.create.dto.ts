import { IsArray, IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';
import { Transform } from 'class-transformer';
import { CaseCategory, CaseStatus } from '@prisma/client';

export class CreateCaseDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsString()
  caseNumber: string;

  @IsOptional()
  @IsEnum(CaseStatus)
  status?: CaseStatus;

  @IsOptional()
  @IsUUID()
  categoryId?: string;

  @IsOptional()
  @IsString()
  defendant: string;
  // defendantId?: string;

  @IsUUID()
  clientId: string;

  @IsOptional()
  @Transform(({ value }) => (value === '' ? null : value))
  @IsUUID()
  courtId?: string | null;

  @IsOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  lawyerIds?: string[];
}
