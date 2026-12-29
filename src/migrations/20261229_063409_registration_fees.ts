import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_landed_cost_settings_registration_fees_vehicle_type" AS ENUM('sedan', 'hatchback', 'wagon', 'suv', 'pickup', 'van', 'truck', 'bus');
  CREATE TABLE "landed_cost_settings_registration_fees" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"vehicle_type" "enum_landed_cost_settings_registration_fees_vehicle_type" NOT NULL,
  	"mvil_registration_pgk" numeric NOT NULL,
  	"safety_sticker_pgk" numeric NOT NULL
  );
  
  ALTER TABLE "landed_cost_settings_registration_fees" ADD CONSTRAINT "landed_cost_settings_registration_fees_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."landed_cost_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "landed_cost_settings_registration_fees_order_idx" ON "landed_cost_settings_registration_fees" USING btree ("_order");
  CREATE INDEX "landed_cost_settings_registration_fees_parent_id_idx" ON "landed_cost_settings_registration_fees" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "landed_cost_settings_registration_fees" CASCADE;
  DROP TYPE "public"."enum_landed_cost_settings_registration_fees_vehicle_type";`)
}
