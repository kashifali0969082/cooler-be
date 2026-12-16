<!-- generated: blob 740dfc459981d6c3eb30207c20d2e2720b55d58e -->
<!-- summary: NestJS module `AdminModule`. -->
# `admin.module.ts`

**Path:** [`src/modules/admin/admin.module.ts`](../../../../../src/modules/admin/admin.module.ts) · **Language:** TypeScript · **Lines:** 28 · **Kind:** NestJS module

NestJS module `AdminModule`.

## Module wiring

- **Imports:** `ConfigModule`
- **Controllers:** `AdminController`
- **Providers:** `AdminService`, `JwtAuthGuard`
- **Exports:** `JwtAuthGuard`, `JwtModule`

## Classes

### `AdminModule`

## Dependencies

**Internal:** [`./admin.controller`](admin.controller.ts.md), [`./admin.service`](admin.service.ts.md), [`./entities/admin.entity`](entities/admin.entity.ts.md), [`../mail/mail.module`](../mail/mail.module.ts.md), [`../../common/guards/jwt-auth.guard`](../../common/guards/jwt-auth.guard.ts.md)

**External:** `@nestjs/common`, `@nestjs/typeorm`, `@nestjs/jwt`, `@nestjs/config`
