<!-- generated: blob c2b436398c65a6a89fe7b39fc1a0e3112513b6a0 -->
<!-- summary: DTO definitions `OrderItemDto`, `CreateOrderDto`. -->
# `create-order.dto.ts`

**Path:** [`src/modules/orders/dto/create-order.dto.ts`](../../../../../../src/modules/orders/dto/create-order.dto.ts) · **Language:** TypeScript · **Lines:** 37 · **Kind:** DTO definitions

DTO definitions `OrderItemDto`, `CreateOrderDto`.

## Classes

### `OrderItemDto`

| Field | Type |
|---|---|
| `itemId` | `string` |
| `name` | `string` |
| `price` | `number` |
| `quantity` | `number` |

### `CreateOrderDto`

| Field | Type |
|---|---|
| `items` | `OrderItemDto[]` |
| `phone` | `string` |
| `address` | `string` |

## Dependencies

**External:** `class-validator`, `class-transformer`, `@nestjs/swagger`
