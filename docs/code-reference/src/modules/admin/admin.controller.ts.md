<!-- generated: blob aee5bc4c17adbf9000ec5283d57a93dfc05cd91a -->
<!-- summary: NestJS controller `AdminController` exposing 5 endpoints under `/admin`. -->
# `admin.controller.ts`

**Path:** [`src/modules/admin/admin.controller.ts`](../../../../../src/modules/admin/admin.controller.ts) · **Language:** TypeScript · **Lines:** 60 · **Kind:** NestJS controller

NestJS controller `AdminController` exposing 5 endpoints under `/admin`.

## HTTP endpoints

| Method | Path | Handler | Description |
|---|---|---|---|
| `POST` | `/admin/login` | `login` | Admin login |
| `POST` | `/admin/forgot-password/request` | `requestPasswordReset` | Request admin password reset (OTP emailed to recovery address) |
| `POST` | `/admin/forgot-password/reset` | `resetPasswordWithOtp` | Reset admin password with OTP from email |
| `PATCH` | `/admin/credentials` | `updateCredentials` | Update admin credentials (triggers email) |
| `GET` | `/admin/profile` | `getProfile` | Get admin profile |

## Classes

### `AdminController`

Methods: `login()`, `requestPasswordReset()`, `resetPasswordWithOtp()`, `updateCredentials()`, `getProfile()`

## Dependencies

**Internal:** [`./admin.service`](admin.service.ts.md), [`./dto/login-admin.dto`](dto/login-admin.dto.ts.md), [`./dto/update-credentials.dto`](dto/update-credentials.dto.ts.md), [`./dto/request-admin-password-reset.dto`](dto/request-admin-password-reset.dto.ts.md), [`./dto/reset-admin-password.dto`](dto/reset-admin-password.dto.ts.md), [`../../common/guards/jwt-auth.guard`](../../common/guards/jwt-auth.guard.ts.md)

**External:** `@nestjs/common`, `@nestjs/swagger`
