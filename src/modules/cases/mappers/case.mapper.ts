import { CaseResponseDto } from '../dtos/case.response.dto';

export function mapCase(entity: any): CaseResponseDto {
  return {
    id: entity.id,
    title: entity.title,
    description: entity.description,
    status: entity.status,
    category: entity.category,
    caseNumber: entity.caseNumber,
    defendant: entity.defendant,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
    client: (entity.client
      ? {
          id: entity.client.id,
          name: entity.client.user?.name,
          surname: entity.client.user?.surname,
          email: entity.client.user?.email,
          phone: entity.client.user?.phone,
        }
      : undefined) as any,
    lawyers: (entity.lawyers ?? []).map((l: any) => ({
      id: l.id,
      name: l.user?.name,
      surname: l.user?.surname,
      phone: l.user?.phone,
    })),
    assistants: (entity.assistantAssignments ?? []).map((a: any) => ({
      role: a.role,
      assistant: {
        id: a.assistant?.id,
        name: a.assistant?.user?.name,
        surname: a.assistant?.user?.surname,
        phone: a.assistant?.user?.phone,
      },
    })),
    court: (entity.court
      ? {
          id: entity.court.id,
          name: entity.court.name,
          city: entity.court.city,
          type: entity.court.type,
        }
      : undefined) as any,
    files: (entity.files ?? []).map((f: any) => ({
      id: f.id,
      title: f.title,
      key: f.key,
      uploadedAt: f.uploadedAt,
    })),
  };
}
