import { MigrationInterface, QueryRunner } from "typeorm";

export class StatusEntityImprovedd1753770791649 implements MigrationInterface {
    name = 'StatusEntityImprovedd1753770791649'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "task" DROP COLUMN "duedate"`);
        await queryRunner.query(`ALTER TABLE "task" ADD "duedate" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "task" DROP COLUMN "duedate"`);
        await queryRunner.query(`ALTER TABLE "task" ADD "duedate" TIMESTAMP`);
    }

}
