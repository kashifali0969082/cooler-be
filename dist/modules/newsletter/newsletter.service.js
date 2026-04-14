"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var NewsletterService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewsletterService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const newsletter_subscriber_entity_1 = require("./entities/newsletter-subscriber.entity");
const mail_service_1 = require("../mail/mail.service");
let NewsletterService = NewsletterService_1 = class NewsletterService {
    constructor(repo, mailService) {
        this.repo = repo;
        this.mailService = mailService;
        this.logger = new common_1.Logger(NewsletterService_1.name);
    }
    normalizeEmail(email) {
        return email.trim().toLowerCase();
    }
    async subscribe(rawEmail) {
        const email = this.normalizeEmail(rawEmail);
        const existing = await this.repo.findOne({ where: { email } });
        if (existing) {
            return { alreadySubscribed: true };
        }
        const row = this.repo.create({ email });
        await this.repo.save(row);
        try {
            await this.mailService.sendNewsletterWelcomeEmail(email);
        }
        catch (err) {
            this.logger.error(`Newsletter saved but welcome email failed for ${email}: ${err.message}`);
        }
        return { alreadySubscribed: false };
    }
};
exports.NewsletterService = NewsletterService;
exports.NewsletterService = NewsletterService = NewsletterService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(newsletter_subscriber_entity_1.NewsletterSubscriber)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        mail_service_1.MailService])
], NewsletterService);
//# sourceMappingURL=newsletter.service.js.map