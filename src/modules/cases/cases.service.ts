import { Injectable, NotFoundException } from '@nestjs/common';
import { CaseRepository } from './repositories/case.repository';
import { CreateCaseDto } from './dtos/case.create.dto';
import { UpdateCaseDto } from './dtos/case.update.dto';
import { AssignLawyerDto } from './dtos/case.assign-lawyer.dto';
import { AssignAssistantDto } from './dtos/case.assign-assistant.dto';
import { mapCase } from './mappers/case.mapper';

@Injectable()
export class CasesService {
  constructor(private readonly caseRepository: CaseRepository) {}

  async create(data: CreateCaseDto, tenantId: string) {
    const entity = await this.caseRepository.create(data, tenantId);
    return mapCase(entity);
  }

  async getByTenant(tenantId: string, user?: any) {
    const cases = await this.caseRepository.getByTenant(tenantId, user?.sub, user?.role);
    return cases.map(mapCase);
  }

  async findById(id: string, user?: any) {
    const entity = await this.caseRepository.findById(id, user?.tenantId, user?.sub, user?.role);
    if (!entity) throw new NotFoundException('Case not found');
    return mapCase(entity);
  }

  async update(id: string, data: UpdateCaseDto, user?: any) {
    await this.findById(id, user);
    const entity = await this.caseRepository.update(id, data);
    return mapCase(entity);
  }

  async delete(id: string, user?: any) {
    await this.findById(id, user);
    await this.caseRepository.delete(id);
    return { success: true };
  }

  async addLawyer(caseId: string, dto: AssignLawyerDto, user?: any) {
    await this.findById(caseId, user);
    const entity = await this.caseRepository.addLawyer(caseId, dto.lawyerId);
    return mapCase(entity);
  }

  async removeLawyer(caseId: string, lawyerId: string, user?: any) {
    await this.findById(caseId, user);
    const entity = await this.caseRepository.removeLawyer(caseId, lawyerId);
    return mapCase(entity);
  }

  async addAssistant(caseId: string, dto: AssignAssistantDto, user?: any) {
    await this.findById(caseId, user);
    await this.caseRepository.addAssistant(caseId, dto.assistantId, dto.role);
    return this.findById(caseId, user);
  }

  async removeAssistant(caseId: string, assistantId: string, user?: any) {
    await this.findById(caseId, user);
    await this.caseRepository.removeAssistant(caseId, assistantId);
    return this.findById(caseId, user);
  }
}
