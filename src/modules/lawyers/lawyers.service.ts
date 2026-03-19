import { Injectable } from '@nestjs/common';
import { LawyerRepository } from './repositories/lawyer.repository';
import { CreateLawyerDto } from './dtos/lawyer.create.dto';

@Injectable()
export class LawyersService {
  constructor(private readonly lawyerRepo: LawyerRepository) {}

  create(data: CreateLawyerDto, tenantId: string) {
    return this.lawyerRepo.create(data, tenantId);
  }

  getAll(tenantId: string) {
    return this.lawyerRepo.getAllByTenant(tenantId);
  }

  getById(id: string) {
    return this.lawyerRepo.getById(id);
  }
}
