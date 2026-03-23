import { IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateCourtDto {
  @IsString()
  name: string;

  @IsUUID()
  tenantId: string;

  @IsOptional()
  @IsString()
  city?: string;

  @IsOptional()
  @IsString()
  type?: string;
}
