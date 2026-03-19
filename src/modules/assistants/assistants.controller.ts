import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AssistantsService } from './assistants.service';
import { CreateAssistantDto } from './dtos/assistant.create.dto';
import { TenantJwtAuthGuard } from '../auth/guards/tenant-jwt-auth.guard';
import { GlobalPermissionsGuard } from '../auth/guards/global-permissions.guard';
import { GlobalPermissions } from '../auth/decorators/global-permissions.decorator';
import { GlobalPermission } from '../auth/constants/global-role-permissions';

@UseGuards(TenantJwtAuthGuard, GlobalPermissionsGuard)
@Controller('assistants')
export class AssistantsController {
  constructor(private readonly assistantsService: AssistantsService) {}

  @GlobalPermissions(GlobalPermission.USER_CREATE)
  @Post()
  create(@Body() data: CreateAssistantDto, @Req() req: any) {
    return this.assistantsService.create(data, req.user.tenantId);
  }

  @GlobalPermissions(GlobalPermission.USER_READ)
  @Get()
  getAll(@Req() req: any) {
    return this.assistantsService.getAll(req.user.tenantId);
  }

  @GlobalPermissions(GlobalPermission.USER_READ)
  @Get(':id')
  getById(@Param('id') id: string) {
    return this.assistantsService.getById(id);
  }
}
