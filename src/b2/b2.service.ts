import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class B2Service {
  private s3: S3Client;
  constructor(private readonly configService: ConfigService) {
    this.s3 = new S3Client({
      region: 'us-east-005',
      endpoint: configService.get<string>('B2_ENDPOINT'),
      credentials: {
        accessKeyId: configService.get<string>('B2_ACCESS_KEY_ID')!,
        secretAccessKey: configService.get<string>('B2_SECRET_KEY_ID')!,
      },
      forcePathStyle: true,
    });
  }

  uploadFile(key: string, buffer: Buffer, contentType: string) {
    return this.s3.send(
      new PutObjectCommand({
        Bucket: this.configService.get<string>('B2_BUCKET'),
        Key: key,
        Body: buffer,
        ContentType: contentType,
      }),
    );
  }
}
