<!-- generated: blob 28ae68fc60f7b79fef680e5b26fdd541fef2c2c8 -->
<!-- summary: Service `UserService`. -->
# `user.service.ts`

**Path:** [`src/modules/user/user.service.ts`](../../../../../src/modules/user/user.service.ts) · **Language:** TypeScript · **Lines:** 66 · **Kind:** Service

Service `UserService`.

## Classes

### `UserService`

Methods: `register()`, `findAll()`, `getByUserByEmail()`, `softDeleteUser()`

| Field | Type |
|---|---|
| `userRepo` | `Repository<User>` |

## Dependencies

**Internal:** [`../../entities/user.entity`](../../entities/user.entity.ts.md), [`@/common/constants/http-responses.types`](../../common/constants/http-responses.types.ts.md), [`../auth/dto/auth.dto`](../auth/dto/auth.dto.ts.md), `@/utils`

**External:** `@nestjs/common`, `@nestjs/typeorm`, `typeorm`
