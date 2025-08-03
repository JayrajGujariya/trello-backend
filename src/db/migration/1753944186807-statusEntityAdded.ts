import { MigrationInterface, QueryRunner } from "typeorm";

export class StatusEntityAdded1753944186807 implements MigrationInterface {
    name = 'StatusEntityAdded1753944186807'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "status" ADD "userId" integer`);
        await queryRunner.query(`ALTER TABLE "status" ADD CONSTRAINT "userId" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "status" DROP CONSTRAINT "userId"`);
        await queryRunner.query(`ALTER TABLE "status" DROP COLUMN "userId"`);
    }

}
