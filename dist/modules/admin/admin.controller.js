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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminController = void 0;
const common_1 = require("@nestjs/common");
const admin_service_1 = require("./admin.service");
const login_admin_dto_1 = require("./dto/login-admin.dto");
const update_credentials_dto_1 = require("./dto/update-credentials.dto");
const request_admin_password_reset_dto_1 = require("./dto/request-admin-password-reset.dto");
const reset_admin_password_dto_1 = require("./dto/reset-admin-password.dto");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const swagger_1 = require("@nestjs/swagger");
let AdminController = class AdminController {
    constructor(adminService) {
        this.adminService = adminService;
    }
    login(dto) {
        return this.adminService.login(dto);
    }
    requestPasswordReset(dto) {
        return this.adminService.requestPasswordReset(dto);
    }
    resetPasswordWithOtp(dto) {
        return this.adminService.resetPasswordWithOtp(dto);
    }
    updateCredentials(req, dto) {
        return this.adminService.updateCredentials(req.user.id, dto);
    }
    getProfile(req) {
        return this.adminService.getProfile(req.user.id);
    }
};
exports.AdminController = AdminController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Admin login' }),
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('login'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [login_admin_dto_1.LoginAdminDto]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "login", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Request admin password reset (OTP emailed to recovery address)' }),
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('forgot-password/request'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [request_admin_password_reset_dto_1.RequestAdminPasswordResetDto]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "requestPasswordReset", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Reset admin password with OTP from email' }),
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('forgot-password/reset'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [reset_admin_password_dto_1.ResetAdminPasswordDto]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "resetPasswordWithOtp", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Update admin credentials (triggers email)' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Patch)('credentials'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, update_credentials_dto_1.UpdateCredentialsDto]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "updateCredentials", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get admin profile' }),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)('profile'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getProfile", null);
exports.AdminController = AdminController = __decorate([
    (0, swagger_1.ApiTags)('admin'),
    (0, common_1.Controller)('admin'),
    __metadata("design:paramtypes", [admin_service_1.AdminService])
], AdminController);
//# sourceMappingURL=admin.controller.js.map