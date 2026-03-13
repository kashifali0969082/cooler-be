<!-- generated: blob e1e125373c8feb215d4845e60e80ec5c74c5296e -->
<!-- summary: NestJS module `AuthModule`. -->
# `auth.module.ts`

**Path:** [`src/modules/auth/auth.module.ts`](../../../../../src/modules/auth/auth.module.ts) · **Language:** TypeScript · **Lines:** 27 · **Kind:** NestJS module

NestJS module `AuthModule`.

## Module wiring

- **Imports:** `PassportModule`, `JwtModule.registerAsync(jwtFactory)`
- **Controllers:** `AuthController`
- **Providers:** `AuthService`, `JwtStrategy`
- **Exports:** `AuthService`, `JwtModule`

## Classes

### `AuthModule`

## Dependencies

**Internal:** [`./auth.service`](auth.service.ts.md), [`./auth.controller`](auth.controller.ts.md), [`./strategy/jwt.strategy`](strategy/jwt.strategy.ts.md)

**External:** `@nestjs/common`, `@nestjs/passport`, `@nestjs/jwt`, `@nestjs/config`
