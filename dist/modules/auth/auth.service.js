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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const user_service_1 = require("../user/user.service");
const utils_1 = require("../../utils");
const config_1 = require("@nestjs/config");
let AuthService = class AuthService {
    constructor(usersService, jwtService, config) {
        this.usersService = usersService;
        this.jwtService = jwtService;
        this.config = config;
    }
    async login(body) {
        const user = await this.usersService.getByUserByEmail(body.email);
        if (!user)
            throw new common_1.HttpException('Invalid email/password', common_1.HttpStatus.NOT_FOUND);
        const { password, ...rest } = user;
        const verifyPassword = await utils_1.Helper.comparePassword(body.password, password);
        if (!verifyPassword)
            throw new common_1.HttpException('Invalid email/password', common_1.HttpStatus.NOT_FOUND);
        const jwt_token = await this.createAccessToken({
            id: user.id,
            email: user.email,
        });
        return {
            status: common_1.HttpStatus.OK,
            message: 'Logged in successfully. ✔️',
            data: {
                ...rest,
                access_token: jwt_token,
            },
        };
    }
    async registration(body) {
        const user = await this.usersService.register(body);
        const { password, ...rest } = user;
        const jwt_token = await this.createAccessToken({
            id: user.id,
            email: user.email,
        });
        return {
            status: common_1.HttpStatus.OK,
            data: {
                ...rest,
                access_token: jwt_token,
            },
        };
    }
    async createAccessToken(payload) {
        const result = this.jwtService.sign(payload, {
            secret: this.config.get('JWT_SECRET'),
        });
        return result;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    (0, common_1.Global)(),
    __metadata("design:paramtypes", [user_service_1.UserService,
        jwt_1.JwtService,
        config_1.ConfigService])
], AuthService);
//# sourceMappingURL=auth.service.js.map