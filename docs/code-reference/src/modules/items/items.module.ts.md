<!-- generated: blob f0f9d79a88b4cca22a87d691bb1d2c2f3775740f -->
<!-- summary: NestJS module `ItemsModule`. -->
# `items.module.ts`

**Path:** [`src/modules/items/items.module.ts`](../../../../../src/modules/items/items.module.ts) · **Language:** TypeScript · **Lines:** 21 · **Kind:** NestJS module

NestJS module `ItemsModule`.

## Module wiring

- **Imports:** `TypeOrmModule.forFeature([Item`, `Category`
- **Controllers:** `ItemsController`, `CategoryController`
- **Providers:** `ItemsService`, `CategoryService`, `S3Service`
- **Exports:** `ItemsService`, `CategoryService`, `S3Service`

## Classes

### `ItemsModule`

## Dependencies

**Internal:** [`./items.service`](items.service.ts.md), [`./items.controller`](items.controller.ts.md), [`./entities/item.entity`](entities/item.entity.ts.md), [`./entities/category.entity`](entities/category.entity.ts.md), [`./category.service`](category.service.ts.md), [`./category.controller`](category.controller.ts.md), [`../../shared/s3/s3.service`](../../shared/s3/s3.service.ts.md)

**External:** `@nestjs/common`, `@nestjs/typeorm`, `@nestjs/jwt`
