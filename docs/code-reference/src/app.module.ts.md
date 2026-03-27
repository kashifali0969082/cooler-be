<!-- generated: blob 1fafcccf964f29d82a3011f192bd8c6d2c27b2c9 -->
<!-- summary: NestJS module `AppModule`. -->
# `app.module.ts`

**Path:** [`src/app.module.ts`](../../../src/app.module.ts) · **Language:** TypeScript · **Lines:** 68 · **Kind:** NestJS module

NestJS module `AppModule`.

## Module wiring

- **Imports:** `ConfigModule.forRoot({ isGlobal: true`, `envFilePath: [ join(projectRoot`, `'.env')`, `join(projectRoot`, ``.env.${process.env.NODE_ENV || 'development'}`)`
- **Controllers:** `AppController`
- **Providers:** `AppService`, `{ provide: APP_GUARD`, `useClass: ThrottlerGuard`, `}`

## Classes

### `AppModule`

## Dependencies

**Internal:** [`./app.controller`](app.controller.ts.md), [`./app.service`](app.service.ts.md), [`./env-paths`](env-paths.ts.md), [`./modules/admin/admin.module`](modules/admin/admin.module.ts.md), [`./modules/items/items.module`](modules/items/items.module.ts.md), [`./modules/orders/orders.module`](modules/orders/orders.module.ts.md), [`./modules/mail/mail.module`](modules/mail/mail.module.ts.md), [`./modules/newsletter/newsletter.module`](modules/newsletter/newsletter.module.ts.md), [`./shared/shared.module`](shared/shared.module.ts.md)

**External:** `path`, `@nestjs/common`, `@nestjs/core`, `@nestjs/throttler`, `@nestjs/config`, `@nestjs/typeorm`
