import { IsUUID } from 'class-validator';

export class AssignLawyerDto {
  @IsUUID()
  lawyerId: string;
}
