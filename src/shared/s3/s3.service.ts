import { randomUUID } from 'crypto';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

@Injectable()
export class S3Service {
  private readonly s3Client: S3Client;
  private readonly logger = new Logger(S3Service.name);

  constructor(private readonly config: ConfigService) {
    this.s3Client = new S3Client({
      region: this.config.get<string>('S3_REGION'),
      credentials: {
        accessKeyId: this.config.get<string>('S3_ACCESS_KEY_ID'),
        secretAccessKey: this.config.get<string>('S3_SECRET_ACCESS_KEY'),
      },
      endpoint: this.config.get<string>('S3_ENDPOINT'),
      forcePathStyle: true, // depends on the provider, but good for local/compat
    });
  }

  async uploadFile(file: Express.Multer.File): Promise<string> {
    const bucket = this.config.get<string>('S3_BUCKET_NAME');
    const key = `cooler-items/${randomUUID()}-${file.originalname.replace(/\s+/g, '-')}`;

    try {
      const command = new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype,
        // ACL: 'public-read', // Bucket policy might handle this instead
      });

      await this.s3Client.send(command);

      // Construct public URL
      // If endpoint is standard AWS: https://bucket.s3.region.amazonaws.com/key
      // If using the specific endpoint provided: https://s3.eu-north-1.amazonaws.com/bucket/key
      const endpoint = this.config.get<string>('S3_ENDPOINT').replace(/\/$/, '');
      return `${endpoint}/${bucket}/${key}`;
    } catch (error) {
      this.logger.error(`Error uploading file to S3: ${error.message}`);
      throw error;
    }
  }
}
