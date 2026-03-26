import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AssistantsService } from './assistants.service';
import { CreateAssistantDto } from './dtos/assistant.create.dto';
import { UpdateAssistantDto } from './dtos/assistant.update.dto';
import { TenantJwtAuthGuard } from '../auth/guards/tenant-jwt-auth.guard';
import { RequiredPermissionsGuard } from '../auth/guards/required-permissions.guard';
import { RequiredPermissions } from '../auth/decorators/required-permissions.decorator';
import {
  TenantPermission,
  UserPermissions,
} from '../auth/constants/tenant-permission.constants';

@UseGuards(TenantJwtAuthGuard, RequiredPermissionsGuard)
@Controller('assistants')
export class AssistantsController {
  constructor(private readonly assistantsService: AssistantsService) {}

  @RequiredPermissions(TenantPermission.USER.CREATE)
  @Post()
  create(@Body() data: CreateAssistantDto, @Req() req: any) {
    return this.assistantsService.create(data, req.user.tenantId);
  }

  @RequiredPermissions(TenantPermission.USER.READ)
  @Get()
  getAll(@Req() req: any) {
    return this.assistantsService.getAll(req.user.tenantId);
  }

  @RequiredPermissions(TenantPermission.USER.READ)
  @Get(':id')
  getById(@Param('id') id: string) {
    return this.assistantsService.getById(id);
  }

  @RequiredPermissions(TenantPermission.USER.UPDATE)
  @Patch(':id')
  @RequiredPermissions(UserPermissions.UPDATE)
  update(@Param('id') id: string, @Body() data: UpdateAssistantDto) {
    return this.assistantsService.update(id, data);
  }
}
