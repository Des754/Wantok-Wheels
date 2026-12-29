import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_vehicles_drivetrain" AS ENUM('2wd', '4wd');
  ALTER TABLE "vehicles" ADD COLUMN "ref_no" varchar;
  ALTER TABLE "vehicles" ADD COLUMN "model_code" varchar;
  ALTER TABLE "vehicles" ADD COLUMN "engine_code" varchar;
  ALTER TABLE "vehicles" ADD COLUMN "grade" varchar;
  ALTER TABLE "vehicles" ADD COLUMN "registration_month" numeric;
  ALTER TABLE "vehicles" ADD COLUMN "drivetrain" "enum_vehicles_drivetrain";
  ALTER TABLE "vehicles" ADD COLUMN "doors" numeric;
  ALTER TABLE "vehicles" ADD COLUMN "seats" numeric;
  ALTER TABLE "vehicles" ADD COLUMN "dimensions" varchar;
  ALTER TABLE "vehicles" ADD COLUMN "source_url" varchar;
  CREATE INDEX "vehicles_ref_no_idx" ON "vehicles" USING btree ("ref_no");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "vehicles_ref_no_idx";
  ALTER TABLE "vehicles" DROP COLUMN "ref_no";
  ALTER TABLE "vehicles" DROP COLUMN "model_code";
  ALTER TABLE "vehicles" DROP COLUMN "engine_code";
  ALTER TABLE "vehicles" DROP COLUMN "grade";
  ALTER TABLE "vehicles" DROP COLUMN "registration_month";
  ALTER TABLE "vehicles" DROP COLUMN "drivetrain";
  ALTER TABLE "vehicles" DROP COLUMN "doors";
  ALTER TABLE "vehicles" DROP COLUMN "seats";
  ALTER TABLE "vehicles" DROP COLUMN "dimensions";
  ALTER TABLE "vehicles" DROP COLUMN "source_url";
  DROP TYPE "public"."enum_vehicles_drivetrain";`)
}
