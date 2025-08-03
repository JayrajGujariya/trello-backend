import { MigrationInterface, QueryRunner } from "typeorm";

export class UserIdAddeds1753952273769 implements MigrationInterface {
    name = 'UserIdAddeds1753952273769'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "status" DROP CONSTRAINT "UQ_f9dc1a8021d2a3297a6f376ff6b"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "status" ADD CONSTRAINT "UQ_f9dc1a8021d2a3297a6f376ff6b" UNIQUE ("title")`);
    }

}
