import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_hero_banner_alt_scroll_to_section" AS ENUM('1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20');
  CREATE TYPE "public"."enum__hero_banner_alt_v_scroll_to_section" AS ENUM('1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20');
  CREATE TABLE IF NOT EXISTS "pages_blocks_social_reel_slider_fallback_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_social_reel_slider_fallback_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "alt_crumbs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_alt_crumbs_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "alt_crumbs" CASCADE;
  DROP TABLE "_alt_crumbs_v" CASCADE;
  ALTER TABLE "pages_blocks_hero_slider_block_slides" ADD COLUMN "mobile_image_id" integer;
  ALTER TABLE "hero_banner_alt" ADD COLUMN "scroll_to_section" "enum_hero_banner_alt_scroll_to_section";
  ALTER TABLE "_pages_v_blocks_hero_slider_block_slides" ADD COLUMN "mobile_image_id" integer;
  ALTER TABLE "_hero_banner_alt_v" ADD COLUMN "scroll_to_section" "enum__hero_banner_alt_v_scroll_to_section";
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_social_reel_slider_fallback_images" ADD CONSTRAINT "pages_blocks_social_reel_slider_fallback_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_social_reel_slider_fallback_images" ADD CONSTRAINT "pages_blocks_social_reel_slider_fallback_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_social_reel_slider"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_social_reel_slider_fallback_images" ADD CONSTRAINT "_pages_v_blocks_social_reel_slider_fallback_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_social_reel_slider_fallback_images" ADD CONSTRAINT "_pages_v_blocks_social_reel_slider_fallback_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_social_reel_slider"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  CREATE INDEX IF NOT EXISTS "pages_blocks_social_reel_slider_fallback_images_order_idx" ON "pages_blocks_social_reel_slider_fallback_images" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_social_reel_slider_fallback_images_parent_id_idx" ON "pages_blocks_social_reel_slider_fallback_images" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_social_reel_slider_fallback_images_image_idx" ON "pages_blocks_social_reel_slider_fallback_images" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_social_reel_slider_fallback_images_order_idx" ON "_pages_v_blocks_social_reel_slider_fallback_images" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_social_reel_slider_fallback_images_parent_id_idx" ON "_pages_v_blocks_social_reel_slider_fallback_images" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_social_reel_slider_fallback_images_image_idx" ON "_pages_v_blocks_social_reel_slider_fallback_images" USING btree ("image_id");
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_hero_slider_block_slides" ADD CONSTRAINT "pages_blocks_hero_slider_block_slides_mobile_image_id_media_id_fk" FOREIGN KEY ("mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_hero_slider_block_slides" ADD CONSTRAINT "_pages_v_blocks_hero_slider_block_slides_mobile_image_id_media_id_fk" FOREIGN KEY ("mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  CREATE INDEX IF NOT EXISTS "pages_blocks_hero_slider_block_slides_mobile_image_idx" ON "pages_blocks_hero_slider_block_slides" USING btree ("mobile_image_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_hero_slider_block_slides_mobile_image_idx" ON "_pages_v_blocks_hero_slider_block_slides" USING btree ("mobile_image_id");
  ALTER TABLE "hero_banner_alt" DROP COLUMN IF EXISTS "title";
  ALTER TABLE "hero_banner_alt" DROP COLUMN IF EXISTS "small_title_text";
  ALTER TABLE "_hero_banner_alt_v" DROP COLUMN IF EXISTS "title";
  ALTER TABLE "_hero_banner_alt_v" DROP COLUMN IF EXISTS "small_title_text";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE IF NOT EXISTS "alt_crumbs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"small_text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_alt_crumbs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"small_text" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "pages_blocks_social_reel_slider_fallback_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_social_reel_slider_fallback_images" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_social_reel_slider_fallback_images" CASCADE;
  DROP TABLE "_pages_v_blocks_social_reel_slider_fallback_images" CASCADE;
  ALTER TABLE "pages_blocks_hero_slider_block_slides" DROP CONSTRAINT "pages_blocks_hero_slider_block_slides_mobile_image_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_hero_slider_block_slides" DROP CONSTRAINT "_pages_v_blocks_hero_slider_block_slides_mobile_image_id_media_id_fk";
  
  DROP INDEX IF EXISTS "pages_blocks_hero_slider_block_slides_mobile_image_idx";
  DROP INDEX IF EXISTS "_pages_v_blocks_hero_slider_block_slides_mobile_image_idx";
  ALTER TABLE "hero_banner_alt" ADD COLUMN "title" varchar DEFAULT '';
  ALTER TABLE "hero_banner_alt" ADD COLUMN "small_title_text" varchar DEFAULT '';
  ALTER TABLE "_hero_banner_alt_v" ADD COLUMN "title" varchar DEFAULT '';
  ALTER TABLE "_hero_banner_alt_v" ADD COLUMN "small_title_text" varchar DEFAULT '';
  DO $$ BEGIN
   ALTER TABLE "alt_crumbs" ADD CONSTRAINT "alt_crumbs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."hero_banner_alt"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_alt_crumbs_v" ADD CONSTRAINT "_alt_crumbs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_hero_banner_alt_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  CREATE INDEX IF NOT EXISTS "alt_crumbs_order_idx" ON "alt_crumbs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "alt_crumbs_parent_id_idx" ON "alt_crumbs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_alt_crumbs_v_order_idx" ON "_alt_crumbs_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_alt_crumbs_v_parent_id_idx" ON "_alt_crumbs_v" USING btree ("_parent_id");
  ALTER TABLE "pages_blocks_hero_slider_block_slides" DROP COLUMN IF EXISTS "mobile_image_id";
  ALTER TABLE "hero_banner_alt" DROP COLUMN IF EXISTS "scroll_to_section";
  ALTER TABLE "_pages_v_blocks_hero_slider_block_slides" DROP COLUMN IF EXISTS "mobile_image_id";
  ALTER TABLE "_hero_banner_alt_v" DROP COLUMN IF EXISTS "scroll_to_section";
  DROP TYPE "public"."enum_hero_banner_alt_scroll_to_section";
  DROP TYPE "public"."enum__hero_banner_alt_v_scroll_to_section";`)
}
