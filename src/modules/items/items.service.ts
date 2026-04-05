import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Item } from './entities/item.entity';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { S3Service } from '../../shared/s3/s3.service';
import { CategoryService } from './category.service';

@Injectable()
export class ItemsService {
  constructor(
    @InjectRepository(Item)
    private readonly itemRepository: Repository<Item>,
    private readonly s3Service: S3Service,
    private readonly categoryService: CategoryService,
  ) {}

  async create(createItemDto: CreateItemDto, file?: Express.Multer.File): Promise<Item> {
    if (file) {
      createItemDto.image = await this.s3Service.uploadFile(file);
    }
    
    // Assign default category if not provided
    if (!createItemDto.categoryId) {
      const defaultCat = await this.categoryService.getDefaultCategory();
      if (defaultCat) {
        createItemDto.categoryId = defaultCat.id;
      }
    }

    const item = this.itemRepository.create(createItemDto);
    return await this.itemRepository.save(item);
  }

  async findAll(page: number = 1, limit: number = 10, categoryId?: number) {
    const where: any = {};
    if (categoryId) {
      where.categoryId = categoryId;
    }

    const [data, total] = await this.itemRepository.findAndCount({
      where,
      relations: ['category'],
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return {
      data,
      total,
      page,
      lastPage: Math.ceil(total / limit),
    };
  }

  async findOne(id: number): Promise<Item> {
    const item = await this.itemRepository.findOne({ 
      where: { id },
      relations: ['category'] 
    });
    if (!item) throw new NotFoundException(`Item #${id} not found`);
    return item;
  }

  async update(id: number, updateItemDto: UpdateItemDto, file?: Express.Multer.File): Promise<Item> {
    const item = await this.findOne(id);
    if (file) {
      updateItemDto.image = await this.s3Service.uploadFile(file);
    }
    this.itemRepository.merge(item, updateItemDto);
    return await this.itemRepository.save(item);
  }

  async remove(id: number): Promise<void> {
    const item = await this.findOne(id);
    await this.itemRepository.remove(item);
  }
}
