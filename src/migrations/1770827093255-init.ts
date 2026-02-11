import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1770827093255 implements MigrationInterface {
    name = 'Init1770827093255'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "testnha" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "data" character varying NOT NULL DEFAULT 'hehe', CONSTRAINT "PK_906588e0c747d1ab9426686b2e1" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "testnha"`);
    }

}
