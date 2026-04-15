import { MigrationInterface, QueryRunner } from 'typeorm';
export declare class ItemDiscountedPrice1770768000000 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
