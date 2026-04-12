import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCaseDto } from '../dtos/case.create.dto';
import { UpdateCaseDto } from '../dtos/case.update.dto';

const CASE_INCLUDE = {
  client: true,
  assignments: {
    include: {
      user: { select: { id: true, name: true, surname: true, phone: true } },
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
        assignments: lawyerIds?.length
          ? {
              create: lawyerIds.map((lawyerId) => ({
                userId: lawyerId, // The lawyerId is actually the Lawyer.userId after fetching
                role: 'LAWYER',
              })),
            }
          : undefined,
      },
      include: CASE_INCLUDE,
    });
  }

  getByTenant(tenantId: string) {
    return this.prismaService.case.findMany({
      where: {
        tenantId,
      },
      include: CASE_INCLUDE,
    });
  }

  findById(id: string, tenantId?: string, userId?: string) {
    return this.prismaService.case.findFirst({
      where: {
        id,
        tenantId,
      },
      include: CASE_INCLUDE,
    });
  }

  update(id: string, data: UpdateCaseDto) {
    const { categoryId, courtId, defendant, ...rest } = data;
    return this.prismaService.case.update({
      where: { id },
      data: {
        ...rest,
        category: {
          ...(categoryId
            ? { connect: { id: categoryId } }
            : { disconnect: true }),
        },
        court: {
          ...(courtId ? { connect: { id: courtId } } : { disconnect: true }),
        },
        defendant: defendant,
      },
      include: CASE_INCLUDE,
    });
  }

  delete(id: string) {
    return this.prismaService.case.delete({ where: { id } });
  }

  // Unified assignment methods
  addAssignment(caseId: string, userId: string, role: string) {
    return this.prismaService.caseAssignment.upsert({
      where: { caseId_userId: { caseId, userId } },
      update: { role },
      create: { caseId, userId, role },
    });
  }

  removeAssignment(caseId: string, userId: string) {
    return this.prismaService.caseAssignment.delete({
      where: { caseId_userId: { caseId, userId } },
    });
  }

  // Legacy method names for backward compatibility
  async addLawyer(caseId: string, userId: string) {
    await this.prismaService.caseAssignment.upsert({
      where: { caseId_userId: { caseId, userId } },
      update: { role: 'LAWYER' },
      create: { caseId, userId, role: 'LAWYER' },
    });
    return this.prismaService.case.findUnique({
      where: { id: caseId },
      include: CASE_INCLUDE,
    });
  }

  async removeLawyer(caseId: string, userId: string) {
    await this.prismaService.caseAssignment.delete({
      where: { caseId_userId: { caseId, userId } },
    });
    return this.prismaService.case.findUnique({
      where: { id: caseId },
      include: CASE_INCLUDE,
    });
  }

  async addAssistant(caseId: string, userId: string, role: string) {
    await this.prismaService.caseAssignment.upsert({
      where: { caseId_userId: { caseId, userId } },
      update: { role },
      create: { caseId, userId, role },
    });
    return this.prismaService.case.findUnique({
      where: { id: caseId },
      include: CASE_INCLUDE,
    });
  }

  async removeAssistant(caseId: string, userId: string) {
    await this.prismaService.caseAssignment.delete({
      where: { caseId_userId: { caseId, userId } },
    });
    return this.prismaService.case.findUnique({
      where: { id: caseId },
      include: CASE_INCLUDE,
    });
  }

  // Lawyer lookup methods
  async findLawyersByIds(lawyerIds: string[]) {
    return this.prismaService.lawyer.findMany({
      where: { id: { in: lawyerIds } },
      select: { userId: true },
    });
  }

  async findLawyerById(lawyerId: string) {
    return this.prismaService.lawyer.findUnique({
      where: { id: lawyerId },
      select: { userId: true },
    });
  }

  // Assistant lookup methods
  async findAssistantById(assistantId: string) {
    return this.prismaService.assistant.findUnique({
      where: { id: assistantId },
      select: { userId: true },
    });
  }
}
