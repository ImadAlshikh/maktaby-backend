import { Module } from '@nestjs/common';
import { FilesController } from './files.controller';
import { FilesService } from './files.service';
import { FileRepository } from './repositories/file.repository';
import { B2Module } from '../b2/b2.module';

@Module({
  controllers: [FilesController],
  providers: [FilesService, FileRepository],
  imports: [B2Module],
})
export class FilesModule {}
