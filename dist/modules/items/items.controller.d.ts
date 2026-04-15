import { ItemsService } from './items.service';
import { S3Service } from '../../shared/s3/s3.service';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
export declare class ItemsController {
    private readonly itemsService;
    private readonly s3Service;
    constructor(itemsService: ItemsService, s3Service: S3Service);
    uploadFile(file: Express.Multer.File): Promise<{
        url: string;
    }>;
    create(createItemDto: CreateItemDto, file: Express.Multer.File): Promise<import("./entities/item.entity").Item>;
    findAll(page?: string, limit?: string, categoryId?: string, minPrice?: string, maxPrice?: string): Promise<{
        data: import("./entities/item.entity").Item[];
        total: number;
        page: number;
        lastPage: number;
    }>;
    findOne(id: number): Promise<import("./entities/item.entity").Item>;
    update(id: number, updateItemDto: UpdateItemDto, file: Express.Multer.File): Promise<import("./entities/item.entity").Item>;
    remove(id: number): Promise<void>;
}
