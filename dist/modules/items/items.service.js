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
exports.ItemsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const item_entity_1 = require("./entities/item.entity");
const s3_service_1 = require("../../shared/s3/s3.service");
const category_service_1 = require("./category.service");
let ItemsService = class ItemsService {
    constructor(itemRepository, s3Service, categoryService) {
        this.itemRepository = itemRepository;
        this.s3Service = s3Service;
        this.categoryService = categoryService;
    }
    normalizeDiscountedPrice(price, discountedPrice) {
        if (discountedPrice === null || discountedPrice === undefined) {
            return null;
        }
        const p = Number(price);
        const d = Number(discountedPrice);
        if (!Number.isFinite(p) || !Number.isFinite(d) || d <= 0 || d >= p) {
            return null;
        }
        return d;
    }
    async create(createItemDto, file) {
        if (file) {
            createItemDto.image = await this.s3Service.uploadFile(file);
        }
        if (!createItemDto.categoryId) {
            const defaultCat = await this.categoryService.getDefaultCategory();
            if (defaultCat) {
                createItemDto.categoryId = defaultCat.id;
            }
        }
        createItemDto.discountedPrice = this.normalizeDiscountedPrice(Number(createItemDto.price), createItemDto.discountedPrice);
        const item = this.itemRepository.create(createItemDto);
        return await this.itemRepository.save(item);
    }
    effectivePriceExpr(qbAlias) {
        return `(CASE
      WHEN ${qbAlias}."discountedPrice" IS NOT NULL
        AND ${qbAlias}."discountedPrice"::numeric > 0
        AND ${qbAlias}."discountedPrice"::numeric < ${qbAlias}.price::numeric
      THEN ${qbAlias}."discountedPrice"::numeric
      ELSE ${qbAlias}.price::numeric
    END)`;
    }
    async findAll(page = 1, limit = 10, categoryId, minPrice, maxPrice) {
        const safePage = Math.max(1, Math.floor(page) || 1);
        const safeLimit = Math.min(100, Math.max(1, Math.floor(limit) || 10));
        let mn = minPrice;
        let mx = maxPrice;
        if (mn != null &&
            mx != null &&
            Number.isFinite(mn) &&
            Number.isFinite(mx) &&
            mn > mx) {
            [mn, mx] = [mx, mn];
        }
        const qb = this.itemRepository
            .createQueryBuilder('item')
            .leftJoinAndSelect('item.category', 'category');
        if (categoryId != null && Number.isFinite(categoryId)) {
            qb.andWhere('item.categoryId = :categoryId', { categoryId });
        }
        const eff = this.effectivePriceExpr('item');
        if (mn != null && Number.isFinite(mn) && mn >= 0) {
            qb.andWhere(`${eff} >= :minPrice`, { minPrice: mn });
        }
        if (mx != null && Number.isFinite(mx) && mx >= 0) {
            qb.andWhere(`${eff} <= :maxPrice`, { maxPrice: mx });
        }
        qb.orderBy('item.createdAt', 'DESC')
            .skip((safePage - 1) * safeLimit)
            .take(safeLimit);
        const [data, total] = await qb.getManyAndCount();
        const lastPage = total === 0 ? 1 : Math.ceil(total / safeLimit);
        return {
            data,
            total,
            page: safePage,
            lastPage,
        };
    }
    async findOne(id) {
        const item = await this.itemRepository.findOne({
            where: { id },
            relations: ['category']
        });
        if (!item)
            throw new common_1.NotFoundException(`Item #${id} not found`);
        return item;
    }
    async update(id, updateItemDto, file) {
        var _a;
        const item = await this.findOne(id);
        if (file) {
            updateItemDto.image = await this.s3Service.uploadFile(file);
        }
        const nextPrice = updateItemDto.price !== undefined ? Number(updateItemDto.price) : Number(item.price);
        let nextDiscounted = (_a = item.discountedPrice) !== null && _a !== void 0 ? _a : null;
        const dtoRecord = updateItemDto;
        if (Object.prototype.hasOwnProperty.call(dtoRecord, 'discountedPrice')) {
            const raw = dtoRecord.discountedPrice;
            if (raw === null || raw === '' || raw === undefined) {
                nextDiscounted = null;
            }
            else {
                nextDiscounted = Number(raw);
            }
        }
        updateItemDto.discountedPrice = this.normalizeDiscountedPrice(nextPrice, nextDiscounted);
        this.itemRepository.merge(item, updateItemDto);
        return await this.itemRepository.save(item);
    }
    async remove(id) {
        const item = await this.findOne(id);
        await this.itemRepository.remove(item);
    }
};
exports.ItemsService = ItemsService;
exports.ItemsService = ItemsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(item_entity_1.Item)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        s3_service_1.S3Service,
        category_service_1.CategoryService])
], ItemsService);
//# sourceMappingURL=items.service.js.map