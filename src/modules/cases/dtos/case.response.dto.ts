import { CaseAssistant, CaseCategory, CaseStatus } from '@prisma/client';

export class CourtInCaseResponseDto {
  id: string;
  name: string;
  city?: string;
  type?: string;
}

export class PersonInCaseResponseDto {
  id: string;
  name: string;
  surname: string;
  phone?: string;
  email?: string;
}

export class AssistantAssignmentResponseDto {
  assistant: PersonInCaseResponseDto;
  role: any;
}

export class FileInCaseResponseDto {
  id: string;
  title: string;
  key: string;
  uploadedAt: Date;
  url: string;
  type: string;
}

export class CaseResponseDto {
  id: string;
  title: string;
  description?: string;
  status: CaseStatus;
  category: CaseCategory;
  caseNumber: string;
  defendant?: string;
  client: PersonInCaseResponseDto;
  lawyers: PersonInCaseResponseDto[];
  assistants: AssistantAssignmentResponseDto[];
  court: CourtInCaseResponseDto;
  files: FileInCaseResponseDto[];
  createdAt: Date;
  updatedAt: Date;
}
