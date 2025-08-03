import { MigrationInterface, QueryRunner } from "typeorm";

export class StatusEntityImproved1753770658752 implements MigrationInterface {
    name = 'StatusEntityImproved1753770658752'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "task" ALTER COLUMN "assignee" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "task" ALTER COLUMN "duedate" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "task" ALTER COLUMN "description" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "task" ALTER COLUMN "description" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "task" ALTER COLUMN "duedate" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "task" ALTER COLUMN "assignee" SET NOT NULL`);
    }

}
