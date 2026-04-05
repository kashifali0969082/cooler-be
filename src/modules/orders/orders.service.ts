import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { WhatsappService } from './whatsapp.service';

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);

  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    private readonly whatsappService: WhatsappService,
  ) {}

  async create(createOrderDto: CreateOrderDto) {
    const order = this.orderRepository.create(createOrderDto);
    const savedOrder = await this.orderRepository.save(order);

    // Send WhatsApp notification
    try {
      await this.whatsappService.sendOrderNotification(
        createOrderDto.items,
        createOrderDto.phone,
        createOrderDto.address,
      );
    } catch (error) {
       this.logger.error('WhatsApp notification failed:', error.message);
    }

    return savedOrder;
  }

  async findAll() {
    return await this.orderRepository.find({
      order: { createdAt: 'DESC' },
    });
  }
}
