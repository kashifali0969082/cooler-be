import Model from '../../../entities/base.entity';
import { Category } from './category.entity';
export declare class ColumnNumericTransformer {
    to(data: number): number;
    from(data: string): number;
}
export declare class Item extends Model {
    name: string;
    price: number;
    discountedPrice: number | null;
    image: string;
    description: string;
    categoryId: number;
    category: Category;
}
