import {
  Injectable,
  NotFoundException,
  Inject,
  forwardRef,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CaseRepository } from './repositories/case.repository';
import { CreateCaseDto } from './dtos/case.create.dto';
import { UpdateCaseDto } from './dtos/case.update.dto';
import { AssignLawyerDto } from './dtos/case.assign-lawyer.dto';
import { AssignAssistantDto } from './dtos/case.assign-assistant.dto';
import { mapCase } from './mappers/case.mapper';
import { B2Service } from '../b2/b2.service';
import { EventsService } from '../common/events/events.service';
import { Events } from '../common/events/constants/event.constants';

@Injectable()
export class CasesService {
  constructor(
    private readonly caseRepository: CaseRepository,
    private readonly b2Service: B2Service,
    private readonly prismaService: PrismaService,
    @Inject(forwardRef(() => EventsService))
    private readonly eventsService: EventsService,
  ) {}

  async create(data: CreateCaseDto, tenantId: string) {
    // Convert lawyerIds to userIds by fetching lawyer profiles
    let userIds: string[] = [];
    if (data.lawyerIds?.length) {
      const lawyers = await this.prismaService.lawyer.findMany({
        where: { id: { in: data.lawyerIds } },
        select: { userId: true },
      });
      userIds = lawyers.map((l) => l.userId);
    }

    // Create case with assignments
    const caseData = { ...data, lawyerIds: userIds };
    const entity = await this.caseRepository.create(caseData, tenantId);
    this.eventsService.emit(Events.CASE_CREATED, { id: entity.id });
    return mapCase(entity, this.b2Service);
  }

  async getByTenant(tenantId: string, user?: any) {
    const cases = await this.caseRepository.getByTenant(tenantId);
    return Promise.all(cases.map((c) => mapCase(c, this.b2Service)));
  }

  async findById(id: string, user?: any) {
    const entity = await this.caseRepository.findById(id, user?.tenantId);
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
    // Fetch lawyer to get userId
    const lawyer = await this.prismaService.lawyer.findUnique({
      where: { id: dto.lawyerId },
      select: { userId: true },
    });
    if (!lawyer) throw new NotFoundException('Lawyer not found');
    const entity = await this.caseRepository.addLawyer(caseId, lawyer.userId);
    return mapCase(entity, this.b2Service);
  }

  async removeLawyer(caseId: string, lawyerId: string, user?: any) {
    await this.findById(caseId, user);
    // Fetch lawyer to get userId
    const lawyer = await this.prismaService.lawyer.findUnique({
      where: { id: lawyerId },
      select: { userId: true },
    });
    if (!lawyer) throw new NotFoundException('Lawyer not found');
    const entity = await this.caseRepository.removeLawyer(
      caseId,
      lawyer.userId,
    );
    return mapCase(entity, this.b2Service);
  }

  async addAssistant(caseId: string, dto: AssignAssistantDto, user?: any) {
    await this.findById(caseId, user);
    // Fetch assistant to get userId
    const assistant = await this.prismaService.assistant.findUnique({
      where: { id: dto.assistantId },
      select: { userId: true },
    });
    if (!assistant) throw new NotFoundException('Assistant not found');
    await this.caseRepository.addAssistant(caseId, assistant.userId, dto.role);
    return this.findById(caseId, user);
  }

  async removeAssistant(caseId: string, assistantId: string, user?: any) {
    await this.findById(caseId, user);
    // Fetch assistant to get userId
    const assistant = await this.prismaService.assistant.findUnique({
      where: { id: assistantId },
      select: { userId: true },
    });
    if (!assistant) throw new NotFoundException('Assistant not found');
    await this.caseRepository.removeAssistant(caseId, assistant.userId);
    return this.findById(caseId, user);
  }
}
