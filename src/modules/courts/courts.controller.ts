import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CourtsService } from './courts.service';
import { CreateCourtDto } from './dtos/court.create.dto';
import { TenantJwtAuthGuard } from '../auth/guards/tenant-jwt-auth.guard';

@UseGuards(TenantJwtAuthGuard)
@Controller('courts')
export class CourtsController {
  constructor(private readonly courtsService: CourtsService) {}

  @Post()
  create(@Body() data: CreateCourtDto) {
    return this.courtsService.create(data);
  }

  @Get()
  findAll() {
    return this.courtsService.findAll();
  }
}
