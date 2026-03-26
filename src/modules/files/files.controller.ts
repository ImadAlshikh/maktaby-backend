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
import { UploadFileDto } from './dtos/file.upload.dto';
import { FilesService } from './files.service';
import { randomUUID } from 'node:crypto';
import { RequiredPermissions } from '../auth/decorators/required-permissions.decorator';
import { TenantPermission } from '../auth/constants/tenant-permission.constants';

@Controller('files')
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @RequiredPermissions(TenantPermission.FILE.CREATE)
  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  upload(
    @UploadedFile() file: Express.Multer.File,
    @Body() data: UploadFileDto,
  ) {
    const key = `tenants/${data.tenantId}/cases/${data.caseId}/${randomUUID()}`;
    return this.filesService.upload(data, file, key);
  }

  @RequiredPermissions(TenantPermission.FILE.READ)
  @Get(':key')
  get(@Param('key') key: string) {
    return this.filesService.get(key);
  }

  @RequiredPermissions(TenantPermission.FILE.DELETE)
  @Delete(':key')
  delete(@Param('key') key: string) {
    return this.filesService.delete(key);
  }

  @RequiredPermissions(TenantPermission.FILE.READ)
  @Get('by-case/:id')
  getByCase(@Param('id') id: string) {
    return this.filesService.getByCase(id);
  }
}
