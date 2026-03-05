import {
  Body,
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { CasesService } from './cases.service';
import { CreateCaseDto } from './dtos/create-case.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { B2Service } from 'src/b2/b2.service';

@Controller('cases')
export class CasesController {
  constructor(private readonly casesService: CasesService) {}

  @Post()
  create(@Body() data: CreateCaseDto) {
    return this.casesService.create(data);
  }
}
