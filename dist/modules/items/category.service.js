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
var CategoryService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const category_entity_1 = require("./entities/category.entity");
let CategoryService = CategoryService_1 = class CategoryService {
    constructor(categoryRepository) {
        this.categoryRepository = categoryRepository;
        this.logger = new common_1.Logger(CategoryService_1.name);
    }
    async onModuleInit() {
        await this.seedDefaultCategory();
    }
    async seedDefaultCategory() {
        const defaultCategory = await this.categoryRepository.findOne({ where: { name: 'Other' } });
        if (!defaultCategory) {
            const newCategory = this.categoryRepository.create({ name: 'Other' });
            await this.categoryRepository.save(newCategory);
            this.logger.log('Default "Other" category seeded.');
        }
    }
    async create(name) {
        const category = this.categoryRepository.create({ name });
        return await this.categoryRepository.save(category);
    }
    async findAll() {
        return await this.categoryRepository.find({ order: { name: 'ASC' } });
    }
    async findOne(id) {
        const category = await this.categoryRepository.findOne({ where: { id } });
        if (!category)
            throw new common_1.NotFoundException(`Category #${id} not found`);
        return category;
    }
    async update(id, name) {
        const category = await this.findOne(id);
        category.name = name;
        return await this.categoryRepository.save(category);
    }
    async remove(id) {
        const category = await this.findOne(id);
        const itemsCount = await this.categoryRepository.manager.count('items', { where: { categoryId: id } });
        if (itemsCount > 0) {
            throw new Error('Cannot delete category with associated items. Please reassign items first.');
        }
        await this.categoryRepository.remove(category);
    }
    async getDefaultCategory() {
        return await this.categoryRepository.findOne({ where: { name: 'Other' } });
    }
};
exports.CategoryService = CategoryService;
exports.CategoryService = CategoryService = CategoryService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(category_entity_1.Category)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], CategoryService);
//# sourceMappingURL=category.service.js.map