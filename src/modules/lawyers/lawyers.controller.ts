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
import { LawyersService } from './lawyers.service';
import { CreateLawyerDto } from './dtos/lawyer.create.dto';
import { UpdateLawyerDto } from './dtos/lawyer.update.dto';
import { TenantJwtAuthGuard } from '../auth/guards/tenant-jwt-auth.guard';
import { RequiredPermissionsGuard } from '../auth/guards/required-permissions.guard';
import { RequiredPermissions } from '../auth/decorators/required-permissions.decorator';
import { TenantPermission } from '../auth/constants/tenant-permission.constants';

@UseGuards(TenantJwtAuthGuard, RequiredPermissionsGuard)
@Controller('lawyers')
export class LawyersController {
  constructor(private readonly laywersService: LawyersService) {}

  @RequiredPermissions(TenantPermission.USER.CREATE)
  @Post()
  create(@Body() data: CreateLawyerDto, @Req() req: any) {
    return this.laywersService.create(data, req.user.tenantId);
  }

  @RequiredPermissions(TenantPermission.USER.READ)
  @Get()
  getAll(@Req() req: any) {
    return this.laywersService.getAll(req.user.tenantId);
  }

  // make real get all function
  @RequiredPermissions(TenantPermission.USER.READ)
  @Get(':id')
  getById(@Param('id') id: string) {
    return this.laywersService.getById(id);
  }

  @RequiredPermissions(TenantPermission.USER.UPDATE)
  @Patch(':id')
  update(@Param('id') id: string, @Body() data: UpdateLawyerDto) {
    return this.laywersService.update(id, data);
  }
}
