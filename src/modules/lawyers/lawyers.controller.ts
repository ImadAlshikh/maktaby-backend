import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { LawyersService } from './lawyers.service';
import { CreateLawyerDto } from './dtos/lawyer.create.dto';
import { TenantJwtAuthGuard } from '../auth/guards/tenant-jwt-auth.guard';
import { RequiredPermissionsGuard } from '../auth/guards/required-permissions.guard';
import { RequiredPermissions } from '../auth/decorators/required-permissions.decorator';
import { GlobalPermission } from '../auth/constants/global-role-permissions';

@UseGuards(TenantJwtAuthGuard, RequiredPermissionsGuard)
@Controller('lawyers')
export class LawyersController {
  constructor(private readonly laywersService: LawyersService) {}

  @Post()
  @RequiredPermissions(GlobalPermission.USER_CREATE)
  create(@Body() data: CreateLawyerDto, @Req() req: any) {
    return this.laywersService.create(data, req.user.tenantId);
  }

  @Get()
  getAll(@Req() req: any) {
    return this.laywersService.getAll(req.user.tenantId);
  }

  // make real get all function

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.laywersService.getById(id);
  }
}
