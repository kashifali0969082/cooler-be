<!-- generated: blob a3b4d43fe011ff760c0b20ee122b397b3b77ab6c -->
<!-- summary: Database entity `Admin`. -->
# `admin.entity.ts`

**Path:** [`src/modules/admin/entities/admin.entity.ts`](../../../../../../src/modules/admin/entities/admin.entity.ts) · **Language:** TypeScript · **Lines:** 31 · **Kind:** Database entity

Database entity `Admin`.

## Classes

### `Admin` — `Model`

Methods: `hashPassword()`

| Field | Type |
|---|---|
| `email` | `string` |
| `password` | `string` |
| `adminId` | `string` |
| `role` | `string` |
| `passwordResetOtp` | `string \| null` |
| `passwordResetOtpExpiresAt` | `Date \| null` |

## Dependencies

**Internal:** [`../../../entities/base.entity`](../../../entities/base.entity.ts.md)

**External:** `typeorm`, `bcrypt`
