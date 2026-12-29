import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_vehicles_listing_type" AS ENUM('stock', 'link');
  ALTER TABLE "vehicles" ADD COLUMN "listing_type" "enum_vehicles_listing_type" DEFAULT 'stock' NOT NULL;
  ALTER TABLE "vehicles" ADD COLUMN "external_url" varchar;
  ALTER TABLE "vehicles" ADD COLUMN "source_name" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "vehicles" DROP COLUMN "listing_type";
  ALTER TABLE "vehicles" DROP COLUMN "external_url";
  ALTER TABLE "vehicles" DROP COLUMN "source_name";
  DROP TYPE "public"."enum_vehicles_listing_type";`)
}
