import { Injectable } from '@nestjs/common';
import { LawyerRepository } from './repositories/lawyer.repository';
import { CreateLawyerDto } from './dtos/lawyer.create.dto';
import { PasswordService } from 'src/modules/common/security/password.service';

@Injectable()
export class LawyersService {
  constructor(
    private readonly lawyerRepo: LawyerRepository,
    private readonly passwordService: PasswordService,
  ) {}

  async create(data: CreateLawyerDto, tenantId: string) {
    const password = data.user.password;
    const hashedPass = await this.passwordService.hash(password);
    const userData = { ...data, user: { ...data.user, password: hashedPass } };
    return this.lawyerRepo.create(userData, tenantId);
  }

  getAll(tenantId: string) {
    return this.lawyerRepo.getAllByTenant(tenantId);
  }

  getById(id: string) {
    return this.lawyerRepo.getById(id);
  }

  update(id: string, data: any) {
    return this.lawyerRepo.update(id, data);
  }
}
