import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_vehicles_status" AS ENUM('available', 'reserved', 'sold');
  CREATE TYPE "public"."enum_vehicles_body_type" AS ENUM('sedan', 'hatchback', 'suv', 'wagon', 'pickup', 'van', 'truck', 'bus');
  CREATE TYPE "public"."enum_vehicles_transmission" AS ENUM('automatic', 'manual', 'cvt');
  CREATE TYPE "public"."enum_vehicles_fuel" AS ENUM('petrol', 'diesel', 'hybrid', 'electric');
  CREATE TYPE "public"."enum_vehicles_steering" AS ENUM('rhd', 'lhd');
  CREATE TYPE "public"."enum_vehicles_destination_port" AS ENUM('port-moresby', 'lae', 'other');
  CREATE TYPE "public"."enum_vehicles_excise_tier" AS ENUM('standard', 'large', 'highEnd', 'luxury');
  CREATE TABLE "vehicles_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL
  );
  
  CREATE TABLE "vehicles" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar,
  	"status" "enum_vehicles_status" DEFAULT 'available' NOT NULL,
  	"make" varchar NOT NULL,
  	"model" varchar NOT NULL,
  	"year" numeric NOT NULL,
  	"mileage_km" numeric,
  	"engine_cc" numeric NOT NULL,
  	"body_type" "enum_vehicles_body_type",
  	"transmission" "enum_vehicles_transmission",
  	"fuel" "enum_vehicles_fuel",
  	"steering" "enum_vehicles_steering" DEFAULT 'rhd' NOT NULL,
  	"color" varchar,
  	"chassis_no" varchar,
  	"auction_grade" varchar,
  	"destination_port" "enum_vehicles_destination_port" DEFAULT 'port-moresby' NOT NULL,
  	"excise_tier" "enum_vehicles_excise_tier" DEFAULT 'standard' NOT NULL,
  	"fob_usd" numeric NOT NULL,
  	"freight_usd" numeric NOT NULL,
  	"insurance_usd" numeric DEFAULT 270 NOT NULL,
  	"description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "landed_cost_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"exchange_rate" numeric DEFAULT 4.8 NOT NULL,
  	"excise_standard" numeric DEFAULT 20 NOT NULL,
  	"excise_large" numeric DEFAULT 40 NOT NULL,
  	"excise_high_end" numeric DEFAULT 60 NOT NULL,
  	"excise_luxury" numeric DEFAULT 110 NOT NULL,
  	"gst_percent" numeric DEFAULT 10 NOT NULL,
  	"customs_entry_fee_pgk" numeric DEFAULT 30 NOT NULL,
  	"brokerage_pgk" numeric DEFAULT 1000 NOT NULL,
  	"quarantine_pgk" numeric DEFAULT 187 NOT NULL,
  	"wharf_handling_pgk" numeric DEFAULT 1600 NOT NULL,
  	"safety_sticker_pgk" numeric DEFAULT 60 NOT NULL,
  	"mvil_registration_pgk" numeric DEFAULT 600 NOT NULL,
  	"markup_percent" numeric DEFAULT 5 NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "vehicles_id" integer;
  ALTER TABLE "vehicles_photos" ADD CONSTRAINT "vehicles_photos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "vehicles_photos" ADD CONSTRAINT "vehicles_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."vehicles"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "vehicles_photos_order_idx" ON "vehicles_photos" USING btree ("_order");
  CREATE INDEX "vehicles_photos_parent_id_idx" ON "vehicles_photos" USING btree ("_parent_id");
  CREATE INDEX "vehicles_photos_image_idx" ON "vehicles_photos" USING btree ("image_id");
  CREATE UNIQUE INDEX "vehicles_slug_idx" ON "vehicles" USING btree ("slug");
  CREATE INDEX "vehicles_updated_at_idx" ON "vehicles" USING btree ("updated_at");
  CREATE INDEX "vehicles_created_at_idx" ON "vehicles" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_vehicles_fk" FOREIGN KEY ("vehicles_id") REFERENCES "public"."vehicles"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_vehicles_id_idx" ON "payload_locked_documents_rels" USING btree ("vehicles_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "vehicles_photos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "vehicles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "landed_cost_settings" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "vehicles_photos" CASCADE;
  DROP TABLE "vehicles" CASCADE;
  DROP TABLE "landed_cost_settings" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_vehicles_fk";
  
  DROP INDEX "payload_locked_documents_rels_vehicles_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "vehicles_id";
  DROP TYPE "public"."enum_vehicles_status";
  DROP TYPE "public"."enum_vehicles_body_type";
  DROP TYPE "public"."enum_vehicles_transmission";
  DROP TYPE "public"."enum_vehicles_fuel";
  DROP TYPE "public"."enum_vehicles_steering";
  DROP TYPE "public"."enum_vehicles_destination_port";
  DROP TYPE "public"."enum_vehicles_excise_tier";`)
}
