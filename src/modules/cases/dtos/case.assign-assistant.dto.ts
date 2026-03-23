import { IsEnum, IsString, IsUUID } from 'class-validator';

export class AssignAssistantDto {
  @IsUUID()
  assistantId: string;

  @IsString()
  role: string;
}
