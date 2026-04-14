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
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const user_entity_1 = require("../../entities/user.entity");
const typeorm_2 = require("typeorm");
const utils_1 = require("../../utils");
let UserService = class UserService {
    constructor(userRepo) {
        this.userRepo = userRepo;
    }
    async register(body) {
        const { email } = body;
        const user = await this.userRepo.findOneBy({ email });
        if (user) {
            throw new common_1.HttpException('Email already exists', common_1.HttpStatus.CONFLICT);
        }
        return Object.defineProperty(await this.userRepo.save(this.userRepo.create(body)), 'password', { enumerable: false });
    }
    async findAll() {
        const users = await this.userRepo.findAndCount({
            select: [
                'id',
                'firstName',
                'lastName',
                'email',
                'createdAt',
                'updatedAt',
            ],
            skip: 0,
            take: 10,
        });
        return utils_1.Helper.paginateResponse({ data: users, page: 1, limit: 10 });
    }
    async getByUserByEmail(email) {
        const user = await this.userRepo.findOne({
            where: { email },
        });
        return user;
    }
    async softDeleteUser(userId) {
        const result = await this.userRepo.softDelete(userId);
        if (!result || !result.affected) {
            throw new common_1.HttpException("Record Not Found", 404);
        }
        return;
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UserService);
//# sourceMappingURL=user.service.js.map