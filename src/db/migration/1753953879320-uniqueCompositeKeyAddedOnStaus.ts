import { MigrationInterface, QueryRunner } from "typeorm";

export class UniqueCompositeKeyAddedOnStaus1753953879320 implements MigrationInterface {
    name = 'UniqueCompositeKeyAddedOnStaus1753953879320'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "status" ADD CONSTRAINT "UQ_d8e3bb496fa45a0e2e4b734674c" UNIQUE ("userId", "title")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "status" DROP CONSTRAINT "UQ_d8e3bb496fa45a0e2e4b734674c"`);
    }

}
