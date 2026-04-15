import { ConfigService } from '@nestjs/config';
import { OrderItemDto } from './dto/create-order.dto';
export declare class WhatsappService {
    private config;
    private readonly logger;
    private client;
    constructor(config: ConfigService);
    sendOrderNotification(items: OrderItemDto[], phone: string, address: string): Promise<void>;
}
