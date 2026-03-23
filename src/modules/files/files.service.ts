import { Injectable } from '@nestjs/common';
import { B2Service } from '../b2/b2.service';
import { FileRepository } from './repositories/file.repository';
import { UploadFileDto } from './dtos/file.upload.dto';

@Injectable()
export class FilesService {
  constructor(
    private readonly b2Service: B2Service,
    private readonly fileRepo: FileRepository,
  ) {}

  async upload(data: UploadFileDto, file: Express.Multer.File, key: string) {
    const fileUpload = await this.b2Service.upload(key, file);
    return this.fileRepo.upload({
      title: data.title,
      caseId: data.caseId,
      key: key,
      mimetype: file.mimetype,
    });
  }

  get(key: string) {
    return this.b2Service.get(key);
  }

  delete(key: string) {
    return this.b2Service.delete(key);
  }

  getByCase(id: string) {
    return this.fileRepo.getByCase(id);
  }
}
