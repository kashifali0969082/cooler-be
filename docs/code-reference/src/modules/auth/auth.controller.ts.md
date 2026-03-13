<!-- generated: blob 9962a3c41690bc6f4e81dd630b1d916f118c9449 -->
<!-- summary: NestJS controller `AuthController` exposing 2 endpoints under `/auth`. -->
# `auth.controller.ts`

**Path:** [`src/modules/auth/auth.controller.ts`](../../../../../src/modules/auth/auth.controller.ts) · **Language:** TypeScript · **Lines:** 26 · **Kind:** NestJS controller

NestJS controller `AuthController` exposing 2 endpoints under `/auth`.

## HTTP endpoints

| Method | Path | Handler | Description |
|---|---|---|---|
| `POST` | `/auth/login` | `login` | User login |
| `POST` | `/auth/register` | `register` | User registration |

## Classes

### `AuthController`

Methods: `login()`, `register()`

## Dependencies

**Internal:** [`./auth.service`](auth.service.ts.md), [`./dto/auth.dto`](dto/auth.dto.ts.md), [`@/modules/auth/dto/registration.dto`](dto/registration.dto.ts.md)

**External:** `@nestjs/common`, `@nestjs/swagger`
