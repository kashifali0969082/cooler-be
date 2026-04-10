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

  /** Keeps discount only when 0 < discountedPrice < price; otherwise null. */
  private normalizeDiscountedPrice(
    price: number,
    discountedPrice: number | null | undefined,
  ): number | null {
    if (discountedPrice === null || discountedPrice === undefined) {
      return null;
    }
    const p = Number(price);
    const d = Number(discountedPrice);
    if (!Number.isFinite(p) || !Number.isFinite(d) || d <= 0 || d >= p) {
      return null;
    }
    return d;
  }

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

    createItemDto.discountedPrice = this.normalizeDiscountedPrice(
      Number(createItemDto.price),
      createItemDto.discountedPrice,
    );
    const item = this.itemRepository.create(createItemDto);
    return await this.itemRepository.save(item);
  }

  /**
   * Unit price the customer pays (Postgres-safe).
   * Quote camelCase columns; alias matches QB (usually unquoted `item`).
   */
  private effectivePriceExpr(qbAlias: string): string {
    return `(CASE
      WHEN ${qbAlias}."discountedPrice" IS NOT NULL
        AND ${qbAlias}."discountedPrice"::numeric > 0
        AND ${qbAlias}."discountedPrice"::numeric < ${qbAlias}.price::numeric
      THEN ${qbAlias}."discountedPrice"::numeric
      ELSE ${qbAlias}.price::numeric
    END)`;
  }

  async findAll(
    page: number = 1,
    limit: number = 10,
    categoryId?: number,
    minPrice?: number,
    maxPrice?: number,
  ) {
    const safePage = Math.max(1, Math.floor(page) || 1);
    const safeLimit = Math.min(100, Math.max(1, Math.floor(limit) || 10));

    let mn = minPrice;
    let mx = maxPrice;
    if (
      mn != null &&
      mx != null &&
      Number.isFinite(mn) &&
      Number.isFinite(mx) &&
      mn > mx
    ) {
      [mn, mx] = [mx, mn];
    }

    const qb = this.itemRepository
      .createQueryBuilder('item')
      .leftJoinAndSelect('item.category', 'category');

    if (categoryId != null && Number.isFinite(categoryId)) {
      qb.andWhere('item.categoryId = :categoryId', { categoryId });
    }

    const eff = this.effectivePriceExpr('item');
    if (mn != null && Number.isFinite(mn) && mn >= 0) {
      qb.andWhere(`${eff} >= :minPrice`, { minPrice: mn });
    }
    if (mx != null && Number.isFinite(mx) && mx >= 0) {
      qb.andWhere(`${eff} <= :maxPrice`, { maxPrice: mx });
    }

    qb.orderBy('item.createdAt', 'DESC')
      .skip((safePage - 1) * safeLimit)
      .take(safeLimit);

    const [data, total] = await qb.getManyAndCount();

    const lastPage = total === 0 ? 1 : Math.ceil(total / safeLimit);

    return {
      data,
      total,
      page: safePage,
      lastPage,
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

    const nextPrice =
      updateItemDto.price !== undefined ? Number(updateItemDto.price) : Number(item.price);
    let nextDiscounted: number | null | undefined = item.discountedPrice ?? null;
    const dtoRecord = updateItemDto as Record<string, unknown>;
    if (Object.prototype.hasOwnProperty.call(dtoRecord, 'discountedPrice')) {
      const raw = dtoRecord.discountedPrice;
      if (raw === null || raw === '' || raw === undefined) {
        nextDiscounted = null;
      } else {
        nextDiscounted = Number(raw);
      }
    }
    updateItemDto.discountedPrice = this.normalizeDiscountedPrice(nextPrice, nextDiscounted);

    this.itemRepository.merge(item, updateItemDto);
    return await this.itemRepository.save(item);
  }

  async remove(id: number): Promise<void> {
    const item = await this.findOne(id);
    await this.itemRepository.remove(item);
  }
}
