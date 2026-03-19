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
  @IsEnum(CaseCategory)
  category?: CaseCategory;

  @IsOptional()
  @IsString()
  defendant?: string;

  @IsUUID()
  clientId: string;

  @IsOptional()
  @Transform(({ value }) => (value === '' ? undefined : value))
  @IsUUID()
  courtId?: string;

  @IsOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  lawyerIds?: string[];
}
