import { IsString, IsUUID } from 'class-validator';

export class LawyerInCaseResponseDto {
  @IsUUID()
  id: string;
  @IsString()
  name: string;
  @IsString()
  surname: string;
}
