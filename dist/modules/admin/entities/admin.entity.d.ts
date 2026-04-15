import Model from '../../../entities/base.entity';
export declare class Admin extends Model {
    email: string;
    password: string;
    adminId: string;
    role: string;
    passwordResetOtp: string | null;
    passwordResetOtpExpiresAt: Date | null;
    hashPassword(): Promise<void>;
}
