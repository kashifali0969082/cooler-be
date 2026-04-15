"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var S3Service_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.S3Service = void 0;
const crypto_1 = require("crypto");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const client_s3_1 = require("@aws-sdk/client-s3");
let S3Service = S3Service_1 = class S3Service {
    constructor(config) {
        this.config = config;
        this.logger = new common_1.Logger(S3Service_1.name);
        this.s3Client = new client_s3_1.S3Client({
            region: this.config.get('S3_REGION'),
            credentials: {
                accessKeyId: this.config.get('S3_ACCESS_KEY_ID'),
                secretAccessKey: this.config.get('S3_SECRET_ACCESS_KEY'),
            },
            endpoint: this.config.get('S3_ENDPOINT'),
            forcePathStyle: true,
        });
    }
    async uploadFile(file) {
        const bucket = this.config.get('S3_BUCKET_NAME');
        const key = `cooler-items/${(0, crypto_1.randomUUID)()}-${file.originalname.replace(/\s+/g, '-')}`;
        try {
            const command = new client_s3_1.PutObjectCommand({
                Bucket: bucket,
                Key: key,
                Body: file.buffer,
                ContentType: file.mimetype,
            });
            await this.s3Client.send(command);
            const endpoint = this.config.get('S3_ENDPOINT').replace(/\/$/, '');
            return `${endpoint}/${bucket}/${key}`;
        }
        catch (error) {
            this.logger.error(`Error uploading file to S3: ${error.message}`);
            throw error;
        }
    }
};
exports.S3Service = S3Service;
exports.S3Service = S3Service = S3Service_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], S3Service);
//# sourceMappingURL=s3.service.js.map