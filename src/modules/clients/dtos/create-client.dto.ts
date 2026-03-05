import { IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateClientDto {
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
