import { OnModuleInit } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Admin } from './entities/admin.entity';
import { LoginAdminDto } from './dto/login-admin.dto';
import { UpdateCredentialsDto } from './dto/update-credentials.dto';
import { RequestAdminPasswordResetDto } from './dto/request-admin-password-reset.dto';
import { ResetAdminPasswordDto } from './dto/reset-admin-password.dto';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { MailService } from '../mail/mail.service';
export declare class AdminService implements OnModuleInit {
    private adminRepository;
    private jwtService;
    private config;
    private mailService;
    private readonly logger;
    private readonly primaryAdminEmail;
    private readonly primaryAdminInitialPassword;
    constructor(adminRepository: Repository<Admin>, jwtService: JwtService, config: ConfigService, mailService: MailService);
    onModuleInit(): Promise<void>;
    private findAdminByEmailCaseInsensitive;
    private seedDefaultAdmin;
    private assignBootstrapCredentials;
    private reconcilePrimaryAdmin;
    login(dto: LoginAdminDto): Promise<{
        access_token: string;
        admin: {
            id: number;
            email: string;
            adminId: string;
            role: string;
        };
    }>;
    updateCredentials(id: number, dto: UpdateCredentialsDto): Promise<{
        message: string;
    }>;
    getProfile(id: number): Promise<Admin>;
    requestPasswordReset(dto: RequestAdminPasswordResetDto): Promise<{
        message: string;
    }>;
    resetPasswordWithOtp(dto: ResetAdminPasswordDto): Promise<{
        message: string;
    }>;
}
