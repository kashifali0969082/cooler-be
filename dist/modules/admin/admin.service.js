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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var AdminService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const admin_entity_1 = require("./entities/admin.entity");
const helper_1 = require("../../utils/helper");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const mail_service_1 = require("../mail/mail.service");
const bcrypt = require("bcrypt");
let AdminService = AdminService_1 = class AdminService {
    constructor(adminRepository, jwtService, config, mailService) {
        this.adminRepository = adminRepository;
        this.jwtService = jwtService;
        this.config = config;
        this.mailService = mailService;
        this.logger = new common_1.Logger(AdminService_1.name);
        this.primaryAdminEmail = 'watercoolern@gmail.com';
        this.primaryAdminInitialPassword = 'CoolerAdmin@2026';
    }
    async onModuleInit() {
        await this.seedDefaultAdmin();
    }
    async findAdminByEmailCaseInsensitive(raw) {
        const trimmed = raw.trim();
        if (!trimmed)
            return null;
        return this.adminRepository
            .createQueryBuilder('a')
            .where('LOWER(a.email) = LOWER(:e)', { e: trimmed })
            .getOne();
    }
    async seedDefaultAdmin() {
        const count = await this.adminRepository.count();
        if (count === 0) {
            const admin = this.adminRepository.create({
                email: this.primaryAdminEmail,
                password: this.primaryAdminInitialPassword,
                adminId: 'ADM-001',
                role: 'admin',
            });
            await this.adminRepository.save(admin);
            this.logger.log(`Default admin seeded: ${this.primaryAdminEmail} / ${this.primaryAdminInitialPassword}`);
            return;
        }
        await this.reconcilePrimaryAdmin();
    }
    async assignBootstrapCredentials(admin) {
        admin.email = this.primaryAdminEmail;
        admin.password = await bcrypt.hash(this.primaryAdminInitialPassword, 10);
        admin.passwordResetOtp = null;
        admin.passwordResetOtpExpiresAt = null;
        await this.adminRepository.save(admin);
    }
    async reconcilePrimaryAdmin() {
        var _a;
        const legacy = await this.findAdminByEmailCaseInsensitive('admin@cooler.com');
        if (legacy) {
            const targetTaken = await this.findAdminByEmailCaseInsensitive(this.primaryAdminEmail);
            if (targetTaken && targetTaken.id !== legacy.id) {
                this.logger.warn('Legacy admin@cooler.com found but primary email already in use on another row — skip migration.');
            }
            else {
                await this.assignBootstrapCredentials(legacy);
                this.logger.log(`Migrated admin@cooler.com → ${this.primaryAdminEmail} / ${this.primaryAdminInitialPassword}`);
            }
        }
        let primary = await this.findAdminByEmailCaseInsensitive(this.primaryAdminEmail);
        if (!primary) {
            const all = await this.adminRepository.find();
            if (all.length === 1) {
                await this.assignBootstrapCredentials(all[0]);
                this.logger.warn(`Single admin row reassigned to ${this.primaryAdminEmail} with bootstrap password.`);
                primary = all[0];
            }
        }
        const syncPwd = ((_a = this.config.get('ADMIN_SYNC_PRIMARY_PASSWORD')) === null || _a === void 0 ? void 0 : _a.trim()) === 'true';
        if (syncPwd && primary) {
            const alreadyOk = await bcrypt.compare(this.primaryAdminInitialPassword, primary.password);
            if (!alreadyOk) {
                await this.assignBootstrapCredentials(primary);
                this.logger.warn('ADMIN_SYNC_PRIMARY_PASSWORD: primary password did not match bootstrap — reset. Set env to false after login if you change the password.');
            }
        }
    }
    async login(dto) {
        var _a, _b, _c;
        const email = (_b = (_a = dto.email) === null || _a === void 0 ? void 0 : _a.trim()) !== null && _b !== void 0 ? _b : '';
        const admin = await this.findAdminByEmailCaseInsensitive(email);
        if (!admin) {
            throw new common_1.HttpException('Invalid credentials', common_1.HttpStatus.UNAUTHORIZED);
        }
        const rawPassword = (_c = dto.password) !== null && _c !== void 0 ? _c : '';
        const isMatch = await bcrypt.compare(rawPassword, admin.password);
        if (!isMatch) {
            throw new common_1.HttpException('Invalid credentials', common_1.HttpStatus.UNAUTHORIZED);
        }
        const token = this.jwtService.sign({ id: admin.id, email: admin.email, adminId: admin.adminId }, { secret: this.config.get('JWT_SECRET'), expiresIn: '24h' });
        return {
            access_token: token,
            admin: {
                id: admin.id,
                email: admin.email,
                adminId: admin.adminId,
                role: admin.role,
            },
        };
    }
    async updateCredentials(id, dto) {
        const admin = await this.adminRepository.findOne({ where: { id } });
        if (!admin) {
            throw new common_1.HttpException('Admin not found', common_1.HttpStatus.NOT_FOUND);
        }
        const changes = [];
        if (dto.email && dto.email !== admin.email) {
            changes.push({ field: 'Email', newValue: dto.email });
            admin.email = dto.email;
        }
        if (dto.adminId && dto.adminId !== admin.adminId) {
            changes.push({ field: 'Admin ID', newValue: dto.adminId });
            admin.adminId = dto.adminId;
        }
        if (dto.password) {
            changes.push({ field: 'Password', newValue: undefined });
            admin.password = await bcrypt.hash(dto.password, 10);
        }
        if (changes.length === 0) {
            return { message: 'No changes detected' };
        }
        await this.adminRepository.save(admin);
        const emailTarget = dto.email || admin.email;
        this.mailService
            .sendCredentialUpdateEmail(emailTarget, changes)
            .catch((err) => this.logger.error('Email send error:', err));
        return { message: 'Credentials updated successfully (TypeORM). A notification email has been sent.' };
    }
    async getProfile(id) {
        const admin = await this.adminRepository.findOne({ where: { id } });
        if (!admin)
            throw new common_1.HttpException('Admin not found', common_1.HttpStatus.NOT_FOUND);
        delete admin.password;
        return admin;
    }
    async requestPasswordReset(dto) {
        var _a;
        const notifyTo = ((_a = this.config.get('ADMIN_PASSWORD_RESET_EMAIL')) === null || _a === void 0 ? void 0 : _a.trim()) ||
            this.primaryAdminEmail;
        const admin = await this.findAdminByEmailCaseInsensitive(dto.email);
        const genericMessage = 'If an account exists for this email, a verification code was sent to the registered recovery address.';
        if (!admin) {
            return { message: genericMessage };
        }
        const otp = helper_1.Helper.generateOTP();
        const expires = new Date(Date.now() + 15 * 60 * 1000);
        admin.passwordResetOtp = otp;
        admin.passwordResetOtpExpiresAt = expires;
        await this.adminRepository.save(admin);
        try {
            await this.mailService.sendAdminPasswordResetOtp(notifyTo, otp, admin.email);
        }
        catch (_b) {
            admin.passwordResetOtp = null;
            admin.passwordResetOtpExpiresAt = null;
            await this.adminRepository.save(admin);
            throw new common_1.HttpException('Could not send email. Check SMTP settings (SMTP_HOST, SMTP_USER, SMTP_PASS).', common_1.HttpStatus.BAD_GATEWAY);
        }
        return { message: genericMessage };
    }
    async resetPasswordWithOtp(dto) {
        const admin = await this.findAdminByEmailCaseInsensitive(dto.email);
        if (!admin ||
            !admin.passwordResetOtp ||
            !admin.passwordResetOtpExpiresAt ||
            admin.passwordResetOtp !== dto.otp.trim()) {
            throw new common_1.HttpException('Invalid or expired code.', common_1.HttpStatus.UNAUTHORIZED);
        }
        if (new Date() > admin.passwordResetOtpExpiresAt) {
            throw new common_1.HttpException('Code has expired. Request a new one.', common_1.HttpStatus.UNAUTHORIZED);
        }
        admin.password = await bcrypt.hash(dto.newPassword, 10);
        admin.passwordResetOtp = null;
        admin.passwordResetOtpExpiresAt = null;
        await this.adminRepository.save(admin);
        return { message: 'Password updated. You can sign in with your new password.' };
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = AdminService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(admin_entity_1.Admin)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        jwt_1.JwtService,
        config_1.ConfigService,
        mail_service_1.MailService])
], AdminService);
//# sourceMappingURL=admin.service.js.map