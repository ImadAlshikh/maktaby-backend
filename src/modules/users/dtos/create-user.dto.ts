import { OmitType } from '@nestjs/mapped-types';
import { IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateUserDto {
  @IsString()
  name: string;
  @IsString()
  surname: string;
  @IsString()
  email: string;
  @IsOptional()
  @IsString()
  password?: string;
  @IsString()
  phone: string;
  @IsString()
  identityNo: string;
  @IsUUID()
  tenantId: string;
}

export class CreateUserWithoutTenantDto {
  @IsString()
  name: string;
  @IsString()
  surname: string;
  @IsString()
  email: string;
  @IsOptional()
  @IsString()
  password?: string;
  @IsString()
  phone: string;
  @IsString()
  identityNo: string;
}
