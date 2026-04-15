import Model from '../../../entities/base.entity';
import { Item } from './item.entity';
export declare class Category extends Model {
    name: string;
    items: Item[];
}
