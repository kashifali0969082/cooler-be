"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.newsletterSubscribers1770249600000 = void 0;
class newsletterSubscribers1770249600000 {
    constructor() {
        this.name = 'newsletterSubscribers1770249600000';
    }
    async up(queryRunner) {
        await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "newsletter_subscribers" (
        "id" SERIAL NOT NULL,
        "created_at" TIMESTAMP NOT NULL DEFAULT ('now'::text)::timestamp(6) with time zone,
        "updated_at" TIMESTAMP NOT NULL DEFAULT ('now'::text)::timestamp(6) with time zone,
        "deleted_at" TIMESTAMP,
        "email" character varying(320) NOT NULL,
        CONSTRAINT "UQ_newsletter_subscribers_email" UNIQUE ("email"),
        CONSTRAINT "PK_newsletter_subscribers" PRIMARY KEY ("id")
      )
    `);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE IF EXISTS "newsletter_subscribers"`);
    }
}
exports.newsletterSubscribers1770249600000 = newsletterSubscribers1770249600000;
//# sourceMappingURL=1770249600000-newsletter-subscribers.js.map