<!-- generated: blob 201c495315a98c3f0f7fb9c62430172a64ef7208 -->
<!-- summary: NestJS controller `NewsletterController` exposing 1 endpoint under `/newsletter`. -->
# `newsletter.controller.ts`

**Path:** [`src/modules/newsletter/newsletter.controller.ts`](../../../../../src/modules/newsletter/newsletter.controller.ts) · **Language:** TypeScript · **Lines:** 19 · **Kind:** NestJS controller

NestJS controller `NewsletterController` exposing 1 endpoint under `/newsletter`.

## HTTP endpoints

| Method | Path | Handler | Description |
|---|---|---|---|
| `POST` | `/newsletter/subscribe` | `subscribe` | Subscribe email to newsletter (stores + welcome email) |

## Classes

### `NewsletterController`

Methods: `subscribe()`

## Dependencies

**Internal:** [`./newsletter.service`](newsletter.service.ts.md), [`./dto/subscribe-newsletter.dto`](dto/subscribe-newsletter.dto.ts.md)

**External:** `@nestjs/common`, `@nestjs/swagger`, `@nestjs/throttler`
