import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { LawyersService } from './lawyers.service';
import { CreateLawyerDto } from './dtos/create-lawyer.dto';

@Controller('lawyers')
export class LawyersController {
  constructor(private readonly laywersService: LawyersService) {}

  @Post()
  create(@Body() data: CreateLawyerDto) {
    return this.laywersService  .create(data);
  }

  @Get()
  getAll() {
    return this.laywersService.getAll();
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.laywersService.getById(id)
  }

  
}
