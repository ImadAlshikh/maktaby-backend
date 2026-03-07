import { Injectable } from '@nestjs/common';
import { CaseRepository } from './repositories/case.repository';
import { CreateCaseDto } from './dtos/create-case.dto';

@Injectable()
export class CasesService {
  constructor(private readonly CaseRepository: CaseRepository) {}

  create(data: CreateCaseDto) {
    return this.CaseRepository.create(data);
  }

  getByTenant(id: string) {
    return this.CaseRepository.getByTenant(id);
  }
}
