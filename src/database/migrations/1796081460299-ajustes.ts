import { MigrationInterface, QueryRunner } from "typeorm";

export class Ajustes1796081460299 implements MigrationInterface {
    name = 'Ajustes1796081460299'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "persona" DROP CONSTRAINT "FK_551ede1f9ac73b4e8f18495c6da"`);
        await queryRunner.query(`ALTER TABLE "role_user" DROP CONSTRAINT "FK_788a980aa4fa89a8859419146ae"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_788a980aa4fa89a8859419146a"`);
        await queryRunner.query(`ALTER TABLE "productos" RENAME COLUMN "description" TO "descripción"`);
        await queryRunner.query(`ALTER TABLE "role_user" RENAME COLUMN "usersId" TO "userId"`);
        await queryRunner.query(`ALTER TABLE "role_user" RENAME CONSTRAINT "PK_871b9da778db239e427eae35843" TO "PK_c9667a1fe5b74f7427a3ab50025"`);
        await queryRunner.query(`CREATE TABLE "user" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "email" character varying NOT NULL, "password" character varying NOT NULL, CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "persona" DROP COLUMN "nombre"`);
        await queryRunner.query(`ALTER TABLE "persona" DROP COLUMN "apellido"`);
        await queryRunner.query(`ALTER TABLE "persona" ADD "nombres" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "persona" ADD "apellidos" character varying NOT NULL`);
        await queryRunner.query(`CREATE INDEX "IDX_2a23ceb75c7511d0523c4aaf49" ON "role_user"  ("userId") `);
        await queryRunner.query(`ALTER TABLE "persona" ADD CONSTRAINT "FK_551ede1f9ac73b4e8f18495c6da" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "role_user" ADD CONSTRAINT "FK_2a23ceb75c7511d0523c4aaf492" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "role_user" DROP CONSTRAINT "FK_2a23ceb75c7511d0523c4aaf492"`);
        await queryRunner.query(`ALTER TABLE "persona" DROP CONSTRAINT "FK_551ede1f9ac73b4e8f18495c6da"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_2a23ceb75c7511d0523c4aaf49"`);
        await queryRunner.query(`ALTER TABLE "persona" DROP COLUMN "apellidos"`);
        await queryRunner.query(`ALTER TABLE "persona" DROP COLUMN "nombres"`);
        await queryRunner.query(`ALTER TABLE "persona" ADD "apellido" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "persona" ADD "nombre" character varying NOT NULL`);
        await queryRunner.query(`DROP TABLE "user"`);
        await queryRunner.query(`ALTER TABLE "role_user" RENAME CONSTRAINT "PK_c9667a1fe5b74f7427a3ab50025" TO "PK_871b9da778db239e427eae35843"`);
        await queryRunner.query(`ALTER TABLE "role_user" RENAME COLUMN "userId" TO "usersId"`);
        await queryRunner.query(`ALTER TABLE "productos" RENAME COLUMN "descripción" TO "description"`);
        await queryRunner.query(`CREATE INDEX "IDX_788a980aa4fa89a8859419146a" ON "role_user" USING btree ("usersId") `);
        await queryRunner.query(`ALTER TABLE "role_user" ADD CONSTRAINT "FK_788a980aa4fa89a8859419146ae" FOREIGN KEY ("usersId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "persona" ADD CONSTRAINT "FK_551ede1f9ac73b4e8f18495c6da" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
