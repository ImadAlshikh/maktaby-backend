import { B2Service } from 'src/modules/b2/b2.service';
import {
  CaseResponseDto,
  FileInCaseResponseDto,
} from '../dtos/case.response.dto';

export async function mapCase(
  entity: any,
  b2Service: B2Service,
): Promise<CaseResponseDto> {
  const mappedFiles: FileInCaseResponseDto[] = await Promise.all(
    (entity.files ?? []).map(async (f: any) => ({
      id: f.id,
      title: f.title,
      key: f.key,
      uploadedAt: f.uploadedAt,
      url: await b2Service.get(f.key),
      type:
        f.mimetype ||
        (f.key?.toLowerCase().endsWith('.txt')
          ? 'text/plain'
          : f.key?.toLowerCase().endsWith('.md')
            ? 'text/markdown'
            : f.key?.toLowerCase().match(/\.(jpeg|jpg|gif|png|webp)$/i)
              ? `image/${f.key.split('.').pop()}`
              : 'application/octet-stream'),
    })),
  );

  // Separate assignments by role
  const assignments = entity.assignments ?? [];
  const lawyers = assignments
    .filter((a: any) => a.role === 'LAWYER')
    .map((a: any) => ({
      id: a.userId,
      name: a.user?.name,
      surname: a.user?.surname,
      phone: a.user?.phone,
      email: a.user?.email,
    }));

  const assistants = assignments
    .filter((a: any) => a.role !== 'LAWYER')
    .map((a: any) => ({
      id: a.userId,
      name: a.user?.name,
      surname: a.user?.surname,
      phone: a.user?.phone,
      email: a.user?.email,
      role: a.role,
    }));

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
          name: entity.client.name,
          surname: entity.client.surname,
          email: entity.client.email,
          phone: entity.client.phone,
        }
      : undefined) as any,
    lawyers,
    assistants,
    court: (entity.court
      ? {
          id: entity.court.id,
          name: entity.court.name,
          city: entity.court.city,
          type: entity.court.type,
        }
      : undefined) as any,
    files: mappedFiles,
  };
}
