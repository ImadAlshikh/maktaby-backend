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
import { RequiredPermissionsGuard } from '../auth/guards/required-permissions.guard';
import { RequiredPermissions } from '../auth/decorators/required-permissions.decorator';
import { GlobalPermission } from '../auth/constants/global-role-permissions';

@UseGuards(TenantJwtAuthGuard, RequiredPermissionsGuard)
@Controller('assistants')
export class AssistantsController {
  constructor(private readonly assistantsService: AssistantsService) {}

  @Post()
  create(@Body() data: CreateAssistantDto, @Req() req: any) {
    return this.assistantsService.create(data, req.user.tenantId);
  }

  @Get()
  getAll(@Req() req: any) {
    return this.assistantsService.getAll(req.user.tenantId);
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.assistantsService.getById(id);
  }
}
