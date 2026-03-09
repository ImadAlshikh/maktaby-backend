import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CasesService } from './cases.service';
import { CreateCaseDto } from './dtos/create-case.dto';

@Controller('cases')
export class CasesController {
  constructor(private readonly casesService: CasesService) {}

  @Post()
  create(@Body() data: CreateCaseDto) {
    return this.casesService.create(data);
  }

  @Get('by-tenant/:id')
  getByTenant(@Param(':id') id: string) {
    return this.casesService.getByTenant(id);
  }
}
