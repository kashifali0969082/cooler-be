"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const items_service_1 = require("./items.service");
const items_controller_1 = require("./items.controller");
const item_entity_1 = require("./entities/item.entity");
const category_entity_1 = require("./entities/category.entity");
const category_service_1 = require("./category.service");
const category_controller_1 = require("./category.controller");
const jwt_1 = require("@nestjs/jwt");
const s3_service_1 = require("../../shared/s3/s3.service");
let ItemsModule = class ItemsModule {
};
exports.ItemsModule = ItemsModule;
exports.ItemsModule = ItemsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([item_entity_1.Item, category_entity_1.Category]),
            jwt_1.JwtModule.register({}),
        ],
        controllers: [items_controller_1.ItemsController, category_controller_1.CategoryController],
        providers: [items_service_1.ItemsService, category_service_1.CategoryService, s3_service_1.S3Service],
        exports: [items_service_1.ItemsService, category_service_1.CategoryService, s3_service_1.S3Service],
    })
], ItemsModule);
//# sourceMappingURL=items.module.js.map