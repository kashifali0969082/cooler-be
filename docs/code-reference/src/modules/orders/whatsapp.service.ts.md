<!-- generated: blob 02b6062abc58259001cadcd3ef3c52837aabce60 -->
<!-- summary: Service `WhatsappService`. -->
# `whatsapp.service.ts`

**Path:** [`src/modules/orders/whatsapp.service.ts`](../../../../../src/modules/orders/whatsapp.service.ts) · **Language:** TypeScript · **Lines:** 44 · **Kind:** Service

Service `WhatsappService`.

## Classes

### `WhatsappService`

Methods: `sendOrderNotification()`

| Field | Type |
|---|---|
| `client` | `Twilio` |
| `items` | `OrderItemDto[]` |
| `phone` | `string` |
| `address` | `string` |

## Dependencies

**Internal:** [`./dto/create-order.dto`](dto/create-order.dto.ts.md)

**External:** `@nestjs/common`, `@nestjs/config`, `twilio`
