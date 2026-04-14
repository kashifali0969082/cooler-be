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
var OrdersService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("./entities/order.entity");
const whatsapp_service_1 = require("./whatsapp.service");
let OrdersService = OrdersService_1 = class OrdersService {
    constructor(orderRepository, whatsappService, config) {
        this.orderRepository = orderRepository;
        this.whatsappService = whatsappService;
        this.config = config;
        this.logger = new common_1.Logger(OrdersService_1.name);
    }
    getCheckoutInfo() {
        const rawWa = this.config.get('BUSINESS_WHATSAPP') || '';
        const whatsappDigits = rawWa.replace(/\D/g, '');
        return {
            whatsappDigits,
            bank: {
                bankName: (this.config.get('PAYMENT_BANK_NAME') || '').trim(),
                accountTitle: (this.config.get('PAYMENT_ACCOUNT_TITLE') || '').trim(),
                accountNumber: (this.config.get('PAYMENT_ACCOUNT_NUMBER') || '').trim(),
                iban: (this.config.get('PAYMENT_IBAN') || '').trim(),
                branchOrNote: (this.config.get('PAYMENT_BRANCH_OR_NOTE') || '').trim(),
            },
        };
    }
    async create(createOrderDto) {
        const order = this.orderRepository.create(createOrderDto);
        const savedOrder = await this.orderRepository.save(order);
        try {
            await this.whatsappService.sendOrderNotification(createOrderDto.items, createOrderDto.phone, createOrderDto.address);
        }
        catch (error) {
            this.logger.error('WhatsApp notification failed:', error.message);
        }
        return savedOrder;
    }
    async findAll() {
        return await this.orderRepository.find({
            order: { createdAt: 'DESC' },
        });
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = OrdersService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        whatsapp_service_1.WhatsappService,
        config_1.ConfigService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map