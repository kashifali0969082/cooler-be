<!-- generated: blob fec78c33f86626bb1520d07948df6e8ada3be800 -->
<!-- summary: NestJS controller `ItemsController` exposing 6 endpoints under `/items`. -->
# `items.controller.ts`

**Path:** [`src/modules/items/items.controller.ts`](../../../../../src/modules/items/items.controller.ts) · **Language:** TypeScript · **Lines:** 86 · **Kind:** NestJS controller

NestJS controller `ItemsController` exposing 6 endpoints under `/items`.

## HTTP endpoints

| Method | Path | Handler | Description |
|---|---|---|---|
| `POST` | `/items/upload` | `uploadFile` |  |
| `POST` | `/items` | `create` |  |
| `GET` | `/items` | `findAll` |  |
| `GET` | `/items/:id` | `findOne` |  |
| `PATCH` | `/items/:id` | `update` |  |
| `DELETE` | `/items/:id` | `remove` |  |

## Classes

### `ItemsController`

Methods: `uploadFile()`, `create()`, `findAll()`, `findOne()`, `update()`, `remove()`

| Field | Type |
|---|---|
| `itemsService` | `ItemsService` |
| `s3Service` | `S3Service` |

## Dependencies

**Internal:** [`./items.service`](items.service.ts.md), [`../../shared/s3/s3.service`](../../shared/s3/s3.service.ts.md), [`./dto/create-item.dto`](dto/create-item.dto.ts.md), [`./dto/update-item.dto`](dto/update-item.dto.ts.md), [`../../common/guards/jwt-auth.guard`](../../common/guards/jwt-auth.guard.ts.md)

**External:** `@nestjs/common`, `@nestjs/platform-express`
