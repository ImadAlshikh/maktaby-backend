import { IsString, IsUUID } from 'class-validator';

export class ClientInCaseResponseDto {
  @IsUUID()
  id: string;
  @IsString()
  name: string;
  @IsString()
  surname: string;
}
