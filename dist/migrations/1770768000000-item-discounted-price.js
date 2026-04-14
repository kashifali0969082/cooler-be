"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemDiscountedPrice1770768000000 = void 0;
class ItemDiscountedPrice1770768000000 {
    constructor() {
        this.name = 'ItemDiscountedPrice1770768000000';
    }
    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE "items" ADD COLUMN IF NOT EXISTS "discountedPrice" numeric(10,2)`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "items" DROP COLUMN IF EXISTS "discountedPrice"`);
    }
}
exports.ItemDiscountedPrice1770768000000 = ItemDiscountedPrice1770768000000;
//# sourceMappingURL=1770768000000-item-discounted-price.js.map