<!-- generated: blob 0ebf0014e8ac38bc1afc27ae9b7cb0cb18a7623c -->
<!-- summary: Service `OrdersService`. -->
# `orders.service.ts`

**Path:** [`src/modules/orders/orders.service.ts`](../../../../../src/modules/orders/orders.service.ts) · **Language:** TypeScript · **Lines:** 70 · **Kind:** Service

Service `OrdersService`.

## Classes

### `OrdersService`

Methods: `getCheckoutInfo()`, `create()`, `findAll()`

| Field | Type |
|---|---|
| `orderRepository` | `Repository<Order>` |
| `whatsappService` | `WhatsappService` |
| `config` | `ConfigService` |

## Types

- `CheckoutInfoPayload` (type)

## Dependencies

**Internal:** [`./entities/order.entity`](entities/order.entity.ts.md), [`./dto/create-order.dto`](dto/create-order.dto.ts.md), [`./whatsapp.service`](whatsapp.service.ts.md)

**External:** `@nestjs/common`, `@nestjs/config`, `@nestjs/typeorm`, `typeorm`
