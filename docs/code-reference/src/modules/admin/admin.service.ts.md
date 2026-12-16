<!-- generated: blob ed2f3774520b48b5ca00d20122da618869f49422 -->
<!-- summary: Service `AdminService`. -->
# `admin.service.ts`

**Path:** [`src/modules/admin/admin.service.ts`](../../../../../src/modules/admin/admin.service.ts) · **Language:** TypeScript · **Lines:** 256 · **Kind:** Service

Service `AdminService`.

## Classes

### `AdminService` — `OnModuleInit`

Methods: `onModuleInit()`, `findAdminByEmailCaseInsensitive()`, `seedDefaultAdmin()`, `assignBootstrapCredentials()`, `reconcilePrimaryAdmin()`, `login()`, `updateCredentials()`, `getProfile()`, `requestPasswordReset()`, `resetPasswordWithOtp()`

| Field | Type |
|---|---|
| `jwtService` | `JwtService` |
| `config` | `ConfigService` |
| `mailService` | `MailService` |

## Dependencies

**Internal:** [`./entities/admin.entity`](entities/admin.entity.ts.md), [`./dto/login-admin.dto`](dto/login-admin.dto.ts.md), [`./dto/update-credentials.dto`](dto/update-credentials.dto.ts.md), [`./dto/request-admin-password-reset.dto`](dto/request-admin-password-reset.dto.ts.md), [`./dto/reset-admin-password.dto`](dto/reset-admin-password.dto.ts.md), [`../../utils/helper`](../../utils/helper.ts.md), [`../mail/mail.service`](../mail/mail.service.ts.md)

**External:** `@nestjs/common`, `@nestjs/typeorm`, `typeorm`, `@nestjs/jwt`, `@nestjs/config`, `bcrypt`
