import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class B2Service {
  private s3: S3Client;
  constructor(private readonly configService: ConfigService) {
    this.s3 = new S3Client({
      region: configService.get<string>('B2_REGION'),
      endpoint: configService.get<string>('B2_ENDPOINT'),
      credentials: {
        accessKeyId: configService.get<string>('B2_ACCESS_KEY_ID')!,
        secretAccessKey: configService.get<string>('B2_SECRET_KEY_ID')!,
      },
      forcePathStyle: true,
    });
  }

  upload(key: string, file: Express.Multer.File) {
    return this.s3.send(
      new PutObjectCommand({
        Bucket: this.configService.get<string>('B2_BUCKET'),
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype,
      }),
    );
  }

  get(key: string) {
    return getSignedUrl(
      this.s3,
      new GetObjectCommand({
        Bucket: this.configService.get<string>('B2_BUCKET'),
        Key: key,
      }),
      { expiresIn: 60 * 30 },
    );
  }

  delete(key: string) {
    return this.s3.send(
      new DeleteObjectCommand({
        Bucket: this.configService.get<string>('B2_BUCKET'),
        Key: key,
      }),
    );
  }
}
