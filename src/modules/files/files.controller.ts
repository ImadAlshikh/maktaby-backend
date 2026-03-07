import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UploadFileDto } from './dtos/upload-file.dto';
import { FilesService } from './files.service';
import { randomUUID } from 'node:crypto';

@Controller('files')
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  upload(
    @UploadedFile() file: Express.Multer.File,
    @Body() data: UploadFileDto,
  ) {
    const key = `tenants/${data.tenantId}/cases/${data.caseId}/${randomUUID()}`;
    return this.filesService.upload(data, file, key);
  }

  @Get(':key')
  get(@Param('key') key: string) {
    return this.filesService.get(key);
  }

  @Delete(':key')
  delete(@Param('key') key: string) {
    return this.filesService.delete(key);
  }

  @Get('by-case/:id')
  getByCase(@Param('id') id: string) {
    return this.filesService.getByCase(id);
  }
}
