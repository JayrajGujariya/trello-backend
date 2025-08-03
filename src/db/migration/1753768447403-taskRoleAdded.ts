import { MigrationInterface, QueryRunner } from "typeorm";

export class TaskRoleAdded1753768447403 implements MigrationInterface {
    name = 'TaskRoleAdded1753768447403'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "status" ("id" SERIAL NOT NULL, "title" character varying NOT NULL, CONSTRAINT "PK_e12743a7086ec826733f54e1d95" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "task" ("id" SERIAL NOT NULL, "title" character varying NOT NULL, "parentId" integer NOT NULL, "priority" character varying NOT NULL, "assignee" character varying NOT NULL, "duedate" TIMESTAMP NOT NULL, "description" text NOT NULL, "userId" integer NOT NULL, CONSTRAINT "PK_fb213f79ee45060ba925ecd576e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "task" ADD CONSTRAINT "parentId" FOREIGN KEY ("parentId") REFERENCES "status"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "task" ADD CONSTRAINT "userId" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "task" DROP CONSTRAINT "userId"`);
        await queryRunner.query(`ALTER TABLE "task" DROP CONSTRAINT "parentId"`);
        await queryRunner.query(`DROP TABLE "task"`);
        await queryRunner.query(`DROP TABLE "status"`);
    }

}
