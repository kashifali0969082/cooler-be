<!-- generated: blob d14049bde81a2b16dc48a620fc61542dacaacf43 -->
<!-- summary: Service `AuthService`. -->
# `auth.service.ts`

**Path:** [`src/modules/auth/auth.service.ts`](../../../../../src/modules/auth/auth.service.ts) · **Language:** TypeScript · **Lines:** 74 · **Kind:** Service

Service `AuthService`.

## Classes

### `AuthService`

Methods: `login()`, `registration()`, `createAccessToken()`

| Field | Type |
|---|---|
| `usersService` | `UserService` |
| `jwtService` | `JwtService` |
| `config` | `ConfigService` |

## Dependencies

**Internal:** [`./dto/auth.dto`](dto/auth.dto.ts.md), [`./interface/Jwt.interface`](interface/Jwt.interface.ts.md), [`../user/user.service`](../user/user.service.ts.md), [`./dto/registration.dto`](dto/registration.dto.ts.md), `@/utils`

**External:** `@nestjs/common`, `@nestjs/jwt`, `@nestjs/config`
