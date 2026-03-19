<!-- generated: blob 4ff5e9a59acbdd8d35faf1d6abec8b2414094f6b -->
<!-- summary: Service `MailService`. -->
# `mail.service.ts`

**Path:** [`src/modules/mail/mail.service.ts`](../../../../../src/modules/mail/mail.service.ts) · **Language:** TypeScript · **Lines:** 205 · **Kind:** Service

Service `MailService`.

## Classes

### `MailService` — `OnModuleInit`

Methods: `onModuleInit()`, `buildSmtpOptions()`, `getFromAddress()`, `sendCredentialUpdateEmail()`, `sendNewsletterWelcomeEmail()`, `sendAdminPasswordResetOtp()`

| Field | Type |
|---|---|
| `transporter` | `nodemailer.Transporter` |
| `to` | `string` |
| `changes` | `` |
| `to` | `string` |
| `otp` | `string` |
| `adminLoginEmail` | `string` |

## Dependencies

**External:** `@nestjs/common`, `@nestjs/config`, `nodemailer`
