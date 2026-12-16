<!-- generated: blob 7eceb2d09c03ed07309cc1c84661aa60bafb7045 -->
<!-- summary: Database entity `User`. -->
# `user.entity.ts`

**Path:** [`src/entities/user.entity.ts`](../../../../src/entities/user.entity.ts) · **Language:** TypeScript · **Lines:** 37 · **Kind:** Database entity

Database entity `User`.

## Classes

### `User` — `Model`

Methods: `hashPassword()`

| Field | Type |
|---|---|
| `email` | `string` |
| `firstName` | `string` |
| `lastName` | `string` |
| `password` | `string` |
| `otpCode` | `string` |
| `isEmailVerified` | `boolean` |
| `isPasswordForget` | `boolean` |
| `isProfileComplete` | `boolean` |

## Dependencies

**Internal:** `@/utils`, [`./base.entity`](base.entity.ts.md)

**External:** `typeorm`
