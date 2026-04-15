import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { WhatsappService } from './whatsapp.service';
export type CheckoutInfoPayload = {
    whatsappDigits: string;
    bank: {
        bankName: string;
        accountTitle: string;
        accountNumber: string;
        iban: string;
        branchOrNote: string;
    };
};
export declare class OrdersService {
    private readonly orderRepository;
    private readonly whatsappService;
    private readonly config;
    private readonly logger;
    constructor(orderRepository: Repository<Order>, whatsappService: WhatsappService, config: ConfigService);
    getCheckoutInfo(): CheckoutInfoPayload;
    create(createOrderDto: CreateOrderDto): Promise<Order>;
    findAll(): Promise<Order[]>;
}
