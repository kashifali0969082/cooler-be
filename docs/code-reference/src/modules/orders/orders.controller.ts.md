<!-- generated: blob 1fc9e6a927fd1957c30fc53b616131377ee3c764 -->
<!-- summary: NestJS controller `OrdersController` exposing 3 endpoints under `/orders`. -->
# `orders.controller.ts`

**Path:** [`src/modules/orders/orders.controller.ts`](../../../../../src/modules/orders/orders.controller.ts) · **Language:** TypeScript · **Lines:** 34 · **Kind:** NestJS controller

NestJS controller `OrdersController` exposing 3 endpoints under `/orders`.

## HTTP endpoints

| Method | Path | Handler | Description |
|---|---|---|---|
| `GET` | `/orders/checkout-info` | `getCheckoutInfo` | Bank + WhatsApp for checkout (public; configure via env) |
| `POST` | `/orders` | `create` | Place an order (triggers WhatsApp notification) |
| `GET` | `/orders` | `findAll` | Get all orders (admin only) |

## Classes

### `OrdersController`

Methods: `getCheckoutInfo()`, `create()`, `findAll()`

## Dependencies

**Internal:** [`./orders.service`](orders.service.ts.md), [`./dto/create-order.dto`](dto/create-order.dto.ts.md), [`../../common/guards/jwt-auth.guard`](../../common/guards/jwt-auth.guard.ts.md)

**External:** `@nestjs/common`, `@nestjs/swagger`
