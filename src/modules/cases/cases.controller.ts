import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CasesService } from './cases.service';
import { CreateCaseDto } from './dtos/case.create.dto';
import { UpdateCaseDto } from './dtos/case.update.dto';
import { AssignLawyerDto } from './dtos/case.assign-lawyer.dto';
import { AssignAssistantDto } from './dtos/case.assign-assistant.dto';
import { TenantJwtAuthGuard } from '../auth/guards/tenant-jwt-auth.guard';
import { RequiredPermissionsGuard } from '../auth/guards/required-permissions.guard';
import { RequiredPermissions } from '../auth/decorators/required-permissions.decorator';
import { GlobalPermission } from '../auth/constants/global-role-permissions';

@UseGuards(TenantJwtAuthGuard, RequiredPermissionsGuard)
@Controller('cases')
export class CasesController {
  constructor(private readonly casesService: CasesService) {}

  // @RequiredPermissions(GlobalPermission.CASE_CREATE)
  @Post()
  create(@Body() data: CreateCaseDto, @Req() req: any) {
    return this.casesService.create(data, req.user.tenantId);
  }

  @Get()
  getAll(@Req() req: any) {
    return this.casesService.getByTenant(req.user.tenantId, req.user);
  }

  // @RequiredPermissions(GlobalPermission.CASE_READ)
  @Get(':id')
  findById(@Param('id') id: string, @Req() req: any) {
    return this.casesService.findById(id, req.user);
  }

  @RequiredPermissions(GlobalPermission.CASE_UPDATE)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() data: UpdateCaseDto,
    @Req() req: any,
  ) {
    return this.casesService.update(id, data, req.user);
  }

  @RequiredPermissions(GlobalPermission.CASE_DELETE)
  @Delete(':id')
  delete(@Param('id') id: string, @Req() req: any) {
    return this.casesService.delete(id, req.user);
  }

  @RequiredPermissions(GlobalPermission.CASE_UPDATE)
  @Post(':id/lawyers')
  addLawyer(
    @Param('id') id: string,
    @Body() dto: AssignLawyerDto,
    @Req() req: any,
  ) {
    return this.casesService.addLawyer(id, dto, req.user);
  }

  @RequiredPermissions(GlobalPermission.CASE_UPDATE)
  @Delete(':id/lawyers/:lawyerId')
  removeLawyer(
    @Param('id') id: string,
    @Param('lawyerId') lawyerId: string,
    @Req() req: any,
  ) {
    return this.casesService.removeLawyer(id, lawyerId, req.user);
  }

  @RequiredPermissions(GlobalPermission.CASE_UPDATE)
  @Post(':id/assistants')
  addAssistant(
    @Param('id') id: string,
    @Body() dto: AssignAssistantDto,
    @Req() req: any,
  ) {
    return this.casesService.addAssistant(id, dto, req.user);
  }

  @RequiredPermissions(GlobalPermission.CASE_UPDATE)
  @Delete(':id/assistants/:assistantId')
  removeAssistant(
    @Param('id') id: string,
    @Param('assistantId') assistantId: string,
    @Req() req: any,
  ) {
    return this.casesService.removeAssistant(id, assistantId, req.user);
  }
}
