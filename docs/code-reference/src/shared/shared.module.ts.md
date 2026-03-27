<!-- generated: blob 41b6353c5bf19c88c8304673a28666e06d466289 -->
<!-- summary: NestJS module `SharedModule`. -->
# `shared.module.ts`

**Path:** [`src/shared/shared.module.ts`](../../../../src/shared/shared.module.ts) · **Language:** TypeScript · **Lines:** 16 · **Kind:** NestJS module

NestJS module `SharedModule`.

## Module wiring

- **Imports:** `LoggerModule.forRoot()`
- **Providers:** `{ provide: APP_INTERCEPTOR`, `useClass: ResponseInterceptor`, `}`

## Classes

### `SharedModule`

## Dependencies

**Internal:** [`./logger/logger.module`](logger/logger.module.ts.md), [`@/common/interceptors/response.interceptor`](../common/interceptors/response.interceptor.ts.md)

**External:** `@nestjs/common`, `@nestjs/core`
