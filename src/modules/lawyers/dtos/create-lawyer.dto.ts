import { IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateLawyerDto {
  @IsString()
  name: string;
  @IsString()
  surname: string;
  @IsString()
  email: string;
  @IsOptional()
  @IsString()
  phone: string;
  @IsString()
  identityNo: string;
  @IsUUID()
  tenantId: string;
}
