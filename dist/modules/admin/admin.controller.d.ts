import { AdminService } from './admin.service';
import { LoginAdminDto } from './dto/login-admin.dto';
import { UpdateCredentialsDto } from './dto/update-credentials.dto';
import { RequestAdminPasswordResetDto } from './dto/request-admin-password-reset.dto';
import { ResetAdminPasswordDto } from './dto/reset-admin-password.dto';
export declare class AdminController {
    private readonly adminService;
    constructor(adminService: AdminService);
    login(dto: LoginAdminDto): Promise<{
        access_token: string;
        admin: {
            id: number;
            email: string;
            adminId: string;
            role: string;
        };
    }>;
    requestPasswordReset(dto: RequestAdminPasswordResetDto): Promise<{
        message: string;
    }>;
    resetPasswordWithOtp(dto: ResetAdminPasswordDto): Promise<{
        message: string;
    }>;
    updateCredentials(req: any, dto: UpdateCredentialsDto): Promise<{
        message: string;
    }>;
    getProfile(req: any): Promise<import("./entities/admin.entity").Admin>;
}
