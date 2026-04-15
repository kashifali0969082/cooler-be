import { AuthService } from './auth.service';
import { AuthDto } from './dto/auth.dto';
import { RegisterUserDto } from '@/modules/auth/dto/registration.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(body: AuthDto): Promise<unknown>;
    register(body: RegisterUserDto): Promise<{
        status: import("@nestjs/common").HttpStatus;
        data: {
            access_token: unknown;
            email: string;
            firstName: string;
            lastName: string;
            otpCode: string;
            isEmailVerified: boolean;
            isPasswordForget: boolean;
            isProfileComplete: boolean;
            id: number;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date;
        };
    }>;
}
