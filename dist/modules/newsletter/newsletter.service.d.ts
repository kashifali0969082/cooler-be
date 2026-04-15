import { Repository } from 'typeorm';
import { NewsletterSubscriber } from './entities/newsletter-subscriber.entity';
import { MailService } from '../mail/mail.service';
export declare class NewsletterService {
    private readonly repo;
    private readonly mailService;
    private readonly logger;
    constructor(repo: Repository<NewsletterSubscriber>, mailService: MailService);
    private normalizeEmail;
    subscribe(rawEmail: string): Promise<{
        alreadySubscribed: boolean;
    }>;
}
