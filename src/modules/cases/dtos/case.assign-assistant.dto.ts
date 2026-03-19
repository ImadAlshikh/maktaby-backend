import { IsEnum, IsUUID } from 'class-validator';
import { AssignmentRole } from '@prisma/client';

export class AssignAssistantDto {
  @IsUUID()
  assistantId: string;

  @IsEnum(AssignmentRole)
  role: AssignmentRole;
}
