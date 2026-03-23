import { IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateUserDto {
  @IsString()
  name: string;
  @IsString()
  surname: string;
  @IsString()
  email: string;
  @IsOptional()
  password: string;
  @IsString()
  phone: string;
  @IsString()
  identityNo: string;
  @IsUUID()
  tenantId: string;
  @IsUUID()
  roleId: string;
}

export class CreateUserWithoutTenantDto {
  @IsString()
  name: string;
  @IsString()
  surname: string;
  @IsString()
  email: string;

  @IsString()
  password: string;
  @IsString()
  phone: string;
  @IsString()
  identityNo: string;
  @IsUUID()
  roleId: string;
}

export class CreateUserWithoutRoleDto {
  @IsString()
  name: string;
  @IsString()
  surname: string;
  @IsString()
  email: string;
  @IsString()
  password: string;
  @IsString()
  phone: string;
  @IsString()
  identityNo: string;
}
