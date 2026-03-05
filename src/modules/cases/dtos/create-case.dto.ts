import { IsString, IsUUID } from 'class-validator';

export class CreateCaseDto {
  @IsString()
  title: string;

  @IsUUID()
  tenantId: string;

  @IsUUID()
  clientId: string;
}
