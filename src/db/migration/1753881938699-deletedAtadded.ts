import { MigrationInterface, QueryRunner } from "typeorm";

export class DeletedAtadded1753881938699 implements MigrationInterface {
    name = 'DeletedAtadded1753881938699'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "task" ADD "deletedAt" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "status" ADD CONSTRAINT "UQ_f9dc1a8021d2a3297a6f376ff6b" UNIQUE ("title")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "status" DROP CONSTRAINT "UQ_f9dc1a8021d2a3297a6f376ff6b"`);
        await queryRunner.query(`ALTER TABLE "task" DROP COLUMN "deletedAt"`);
    }

}
