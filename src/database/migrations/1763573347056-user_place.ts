import { MigrationInterface, QueryRunner } from "typeorm";

export class UserPlace1763573347056 implements MigrationInterface {
    name = 'UserPlace1763573347056'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ADD "place" character varying NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "place"`);
    }

}
