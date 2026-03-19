import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCaseDto } from '../dtos/case.create.dto';
import { UpdateCaseDto } from '../dtos/case.update.dto';
import { AssignmentRole, UserRole } from '@prisma/client';
const CASE_INCLUDE = {
  client: {
    include: {
      user: {
        select: {
          id: true,
          name: true,
          surname: true,
          email: true,
          phone: true,
        },
      },
    },
  },
  lawyers: {
    include: {
      user: { select: { id: true, name: true, surname: true, phone: true } },
    },
  },
  assistantAssignments: {
    include: {
      assistant: {
        include: {
          user: {
            select: { id: true, name: true, surname: true, phone: true },
          },
        },
      },
    },
  },
  court: true,
  files: true,
};

@Injectable()
export class CaseRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(data: CreateCaseDto, tenantId: string) {
    const { lawyerIds, ...rest } = data;
    return this.prismaService.case.create({
      data: {
        ...rest,
        
        tenantId,
        lawyers: lawyerIds?.length
          ? { connect: lawyerIds.map((id) => ({ id })) }
          : undefined,
      },
      include: CASE_INCLUDE,
    });
  }

  getByTenant(tenantId: string, userId?: string, role?: UserRole) {
    const where: any = { tenantId };

    if (role === UserRole.LAWYER && userId) {
      where.lawyers = { some: { userId } };
    } else if (role === UserRole.ASSISTANT && userId) {
      where.assistantAssignments = { some: { assistant: { userId } } };
    }

    return this.prismaService.case.findMany({
      where,
      include: CASE_INCLUDE,
    });
  }

  findById(id: string, tenantId?: string, userId?: string, role?: UserRole) {
    const where: any = { id };
    if (tenantId) where.tenantId = tenantId;

    if (role === UserRole.LAWYER && userId) {
      where.lawyers = { some: { userId } };
    } else if (role === UserRole.ASSISTANT && userId) {
      where.assistantAssignments = { some: { assistant: { userId } } };
    }

    return this.prismaService.case.findFirst({
      where,
      include: CASE_INCLUDE,
    });
  }

  update(id: string, data: UpdateCaseDto) {
    return this.prismaService.case.update({
      where: { id },
      data,
      include: CASE_INCLUDE,
    });
  }

  delete(id: string) {
    return this.prismaService.case.delete({ where: { id } });
  }

  addLawyer(caseId: string, lawyerId: string) {
    return this.prismaService.case.update({
      where: { id: caseId },
      data: { lawyers: { connect: { id: lawyerId } } },
      include: CASE_INCLUDE,
    });
  }

  removeLawyer(caseId: string, lawyerId: string) {
    return this.prismaService.case.update({
      where: { id: caseId },
      data: { lawyers: { disconnect: { id: lawyerId } } },
      include: CASE_INCLUDE,
    });
  }

  async addAssistant(
    caseId: string,
    assistantId: string,
    role: AssignmentRole,
  ) {
    return this.prismaService.caseAssistant.upsert({
      where: { caseId_assistantId: { caseId, assistantId } },
      update: { role },
      create: { caseId, assistantId, role },
    });
  }

  removeAssistant(caseId: string, assistantId: string) {
    return this.prismaService.caseAssistant.delete({
      where: { caseId_assistantId: { caseId, assistantId } },
    });
  }
}
