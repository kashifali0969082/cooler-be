import { MigrationInterface, QueryRunner } from "typeorm";
export declare class users1764145776361 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
