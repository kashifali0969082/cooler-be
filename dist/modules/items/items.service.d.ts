import { Repository } from 'typeorm';
import { Item } from './entities/item.entity';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { S3Service } from '../../shared/s3/s3.service';
import { CategoryService } from './category.service';
export declare class ItemsService {
    private readonly itemRepository;
    private readonly s3Service;
    private readonly categoryService;
    constructor(itemRepository: Repository<Item>, s3Service: S3Service, categoryService: CategoryService);
    private normalizeDiscountedPrice;
    create(createItemDto: CreateItemDto, file?: Express.Multer.File): Promise<Item>;
    private effectivePriceExpr;
    findAll(page?: number, limit?: number, categoryId?: number, minPrice?: number, maxPrice?: number): Promise<{
        data: Item[];
        total: number;
        page: number;
        lastPage: number;
    }>;
    findOne(id: number): Promise<Item>;
    update(id: number, updateItemDto: UpdateItemDto, file?: Express.Multer.File): Promise<Item>;
    remove(id: number): Promise<void>;
}
