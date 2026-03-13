<!-- generated: blob 1752ba1dec9009b9f40062a03433bab25c6567b0 -->
<!-- summary: Database entity `ColumnNumericTransformer`, `Item`. -->
# `item.entity.ts`

**Path:** [`src/modules/items/entities/item.entity.ts`](../../../../../../src/modules/items/entities/item.entity.ts) · **Language:** TypeScript · **Lines:** 46 · **Kind:** Database entity

Database entity `ColumnNumericTransformer`, `Item`.

## Classes

### `ColumnNumericTransformer`

Methods: `to()`, `from()`

### `Item` — `Model`

| Field | Type |
|---|---|
| `name` | `string` |
| `price` | `number` |
| `discountedPrice` | `number \| null` |
| `image` | `string` |
| `description` | `string` |
| `categoryId` | `number` |
| `category` | `Category` |

## Dependencies

**Internal:** [`../../../entities/base.entity`](../../../entities/base.entity.ts.md), [`./category.entity`](category.entity.ts.md)

**External:** `typeorm`
