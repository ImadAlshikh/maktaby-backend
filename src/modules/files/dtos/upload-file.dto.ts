import { IsDefined, IsString, IsUUID } from 'class-validator';

export class UploadFileDto {
  @IsString()
  title: string;
  @IsUUID()
  caseId: string;
  @IsUUID()
  tenantId: string;
}
