import { Injectable, NotFoundException } from '@nestjs/common';
import { CaseRepository } from './repositories/case.repository';
import { CreateCaseDto } from './dtos/case.create.dto';
import { UpdateCaseDto } from './dtos/case.update.dto';
import { AssignLawyerDto } from './dtos/case.assign-lawyer.dto';
import { AssignAssistantDto } from './dtos/case.assign-assistant.dto';
import { mapCase } from './mappers/case.mapper';
import { B2Service } from '../b2/b2.service';

@Injectable()
export class CasesService {
  constructor(
    private readonly caseRepository: CaseRepository,
    private readonly b2Service: B2Service,
  ) {}

  async create(data: CreateCaseDto, tenantId: string) {
    const entity = await this.caseRepository.create(data, tenantId);
    return mapCase(entity, this.b2Service);
  }

  async getByTenant(tenantId: string, user?: any) {
    const cases = await this.caseRepository.getByTenant(tenantId, user?.sub);
    return Promise.all(cases.map((c) => mapCase(c, this.b2Service)));
  }

  async findById(id: string, user?: any) {
    const entity = await this.caseRepository.findById(
      id,
      user?.tenantId,
      user?.sub,
    );
    if (!entity) throw new NotFoundException('Case not found');
    return mapCase(entity, this.b2Service);
  }

  async update(id: string, data: UpdateCaseDto, user?: any) {
    await this.findById(id, user);
    const entity = await this.caseRepository.update(id, data);
    return mapCase(entity, this.b2Service);
  }

  async delete(id: string, user?: any) {
    await this.findById(id, user);
    await this.caseRepository.delete(id);
    return { success: true };
  }

  async addLawyer(caseId: string, dto: AssignLawyerDto, user?: any) {
    await this.findById(caseId, user);
    const entity = await this.caseRepository.addLawyer(caseId, dto.lawyerId);
    return mapCase(entity, this.b2Service);
  }

  async removeLawyer(caseId: string, lawyerId: string, user?: any) {
    await this.findById(caseId, user);
    const entity = await this.caseRepository.removeLawyer(caseId, lawyerId);
    return mapCase(entity, this.b2Service);
  }

  async addAssistant(caseId: string, dto: AssignAssistantDto, user?: any) {
    await this.findById(caseId, user);
    await this.caseRepository.addAssistant(caseId, dto.assistantId);
    return this.findById(caseId, user);
  }

  async removeAssistant(caseId: string, assistantId: string, user?: any) {
    await this.findById(caseId, user);
    await this.caseRepository.removeAssistant(caseId, assistantId);
    return this.findById(caseId, user);
  }
}
