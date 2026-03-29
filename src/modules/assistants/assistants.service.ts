import { Injectable } from '@nestjs/common';
import { AssistantRepository } from './repositories/assistant.repository';
import { CreateAssistantDto } from './dtos/assistant.create.dto';
import { PasswordService } from 'src/modules/common/security/password.service';

@Injectable()
export class AssistantsService {
  constructor(
    private readonly assistantRepo: AssistantRepository,
    private readonly passwordService: PasswordService,
  ) {}

  async create(data: CreateAssistantDto, tenantId: string) {
    const password = data.user.password;
    const hashedPass = await this.passwordService.hash(password);
    const userData = {
      ...data,
      user: { ...data.user, password: hashedPass },
    };
    return this.assistantRepo.create(userData, tenantId);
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
