"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminPasswordResetOtp1770854400000 = void 0;
class AdminPasswordResetOtp1770854400000 {
    constructor() {
        this.name = 'AdminPasswordResetOtp1770854400000';
    }
    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE "admins" ADD COLUMN IF NOT EXISTS "passwordResetOtp" character varying(6)`);
        await queryRunner.query(`ALTER TABLE "admins" ADD COLUMN IF NOT EXISTS "passwordResetOtpExpiresAt" TIMESTAMP`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "admins" DROP COLUMN IF EXISTS "passwordResetOtpExpiresAt"`);
        await queryRunner.query(`ALTER TABLE "admins" DROP COLUMN IF EXISTS "passwordResetOtp"`);
    }
}
exports.AdminPasswordResetOtp1770854400000 = AdminPasswordResetOtp1770854400000;
//# sourceMappingURL=1770854400000-admin-password-reset-otp.js.map