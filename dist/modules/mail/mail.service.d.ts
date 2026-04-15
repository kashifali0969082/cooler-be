import { OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
export declare class MailService implements OnModuleInit {
    private config;
    private readonly logger;
    private transporter;
    constructor(config: ConfigService);
    onModuleInit(): void;
    private buildSmtpOptions;
    private getFromAddress;
    sendCredentialUpdateEmail(to: string, changes: {
        field: string;
        newValue?: string;
    }[]): Promise<void>;
    sendNewsletterWelcomeEmail(to: string): Promise<void>;
    sendAdminPasswordResetOtp(to: string, otp: string, adminLoginEmail: string): Promise<void>;
}
