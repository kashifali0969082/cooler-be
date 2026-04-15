import { HttpStatus } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AuthDto } from './dto/auth.dto';
import { JwtPayload } from './interface/Jwt.interface';
import { UserService } from '../user/user.service';
import { RegisterUserDto } from './dto/registration.dto';
import { ConfigService } from '@nestjs/config';
export declare class AuthService {
    private usersService;
    private jwtService;
    private readonly config;
    constructor(usersService: UserService, jwtService: JwtService, config: ConfigService);
    login(body: AuthDto): Promise<unknown>;
    registration(body: RegisterUserDto): Promise<{
        status: HttpStatus;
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
    createAccessToken(payload: JwtPayload): Promise<unknown>;
}
