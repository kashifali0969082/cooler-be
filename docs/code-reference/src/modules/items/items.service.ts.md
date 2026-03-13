<!-- generated: blob ac7ad9cdf3ff2c2822ee29f18976219f957eccc5 -->
<!-- summary: Service `ItemsService`. -->
# `items.service.ts`

**Path:** [`src/modules/items/items.service.ts`](../../../../../src/modules/items/items.service.ts) · **Language:** TypeScript · **Lines:** 161 · **Kind:** Service

Service `ItemsService`.

## Classes

### `ItemsService`

Methods: `normalizeDiscountedPrice()`, `create()`, `effectivePriceExpr()`, `findAll()`, `findOne()`, `update()`, `remove()`

| Field | Type |
|---|---|
| `itemRepository` | `Repository<Item>` |
| `s3Service` | `S3Service` |
| `categoryService` | `CategoryService` |
| `price` | `number` |
| `discountedPrice` | `number \| null \| undefined` |
| `page` | `number` |
| `limit` | `number` |
| `categoryId` | `number` |
| `minPrice` | `number` |
| `maxPrice` | `number` |

## Dependencies

**Internal:** [`./entities/item.entity`](entities/item.entity.ts.md), [`./dto/create-item.dto`](dto/create-item.dto.ts.md), [`./dto/update-item.dto`](dto/update-item.dto.ts.md), [`../../shared/s3/s3.service`](../../shared/s3/s3.service.ts.md), [`./category.service`](category.service.ts.md)

**External:** `@nestjs/common`, `@nestjs/typeorm`, `typeorm`
