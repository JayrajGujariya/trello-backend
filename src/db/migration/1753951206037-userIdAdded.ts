import { MigrationInterface, QueryRunner } from "typeorm";

export class UserIdAdded1753951206037 implements MigrationInterface {
    name = 'UserIdAdded1753951206037'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "status" DROP CONSTRAINT "userId"`);
        await queryRunner.query(`ALTER TABLE "status" ALTER COLUMN "userId" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "status" ADD CONSTRAINT "userId" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "status" DROP CONSTRAINT "userId"`);
        await queryRunner.query(`ALTER TABLE "status" ALTER COLUMN "userId" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "status" ADD CONSTRAINT "userId" FOREIGN KEY ("userId", "userId") REFERENCES "user"("id","id") ON DELETE CASCADE ON UPDATE CASCADE`);
    }

}
