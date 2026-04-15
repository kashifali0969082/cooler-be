import Model from './base.entity';
export declare class User extends Model {
    email: string;
    firstName: string;
    lastName: string;
    password: string;
    otpCode: string;
    isEmailVerified: boolean;
    isPasswordForget: boolean;
    isProfileComplete: boolean;
    hashPassword(): Promise<void>;
}
