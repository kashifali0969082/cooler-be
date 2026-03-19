<!-- generated: blob a70f0b7000e981e0dfe6b8b8f9782d34d039bcfe -->
<!-- summary: Service `NewsletterService`. -->
# `newsletter.service.ts`

**Path:** [`src/modules/newsletter/newsletter.service.ts`](../../../../../src/modules/newsletter/newsletter.service.ts) · **Language:** TypeScript · **Lines:** 44 · **Kind:** Service

Service `NewsletterService`.

## Classes

### `NewsletterService`

Methods: `normalizeEmail()`, `subscribe()`

| Field | Type |
|---|---|
| `repo` | `Repository<NewsletterSubscriber>` |
| `mailService` | `MailService` |

## Dependencies

**Internal:** [`./entities/newsletter-subscriber.entity`](entities/newsletter-subscriber.entity.ts.md), [`../mail/mail.service`](../mail/mail.service.ts.md)

**External:** `@nestjs/common`, `@nestjs/typeorm`, `typeorm`
