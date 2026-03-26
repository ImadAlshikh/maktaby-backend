import { Injectable } from '@nestjs/common';
import { AssistantRepository } from './repositories/assistant.repository';
import { CreateAssistantDto } from './dtos/assistant.create.dto';

@Injectable()
export class AssistantsService {
  constructor(private readonly assistantRepo: AssistantRepository) {}

  create(data: CreateAssistantDto, tenantId: string) {
    return this.assistantRepo.create(data, tenantId);
  }

  getAll(tenantId: string) {
    return this.assistantRepo.getAllByTenant(tenantId);
  }

  getById(id: string) {
    return this.assistantRepo.getById(id);
  }

  update(id: string, data: any) {
    return this.assistantRepo.update(id, data);
  }
}
