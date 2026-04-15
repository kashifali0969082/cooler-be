import { ConfigService } from '@nestjs/config';
export declare class S3Service {
    private readonly config;
    private readonly s3Client;
    private readonly logger;
    constructor(config: ConfigService);
    uploadFile(file: Express.Multer.File): Promise<string>;
}
