import { OnModuleInit } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity';
export declare class CategoryService implements OnModuleInit {
    private readonly categoryRepository;
    private readonly logger;
    constructor(categoryRepository: Repository<Category>);
    onModuleInit(): Promise<void>;
    private seedDefaultCategory;
    create(name: string): Promise<Category>;
    findAll(): Promise<Category[]>;
    findOne(id: number): Promise<Category>;
    update(id: number, name: string): Promise<Category>;
    remove(id: number): Promise<void>;
    getDefaultCategory(): Promise<Category>;
}
