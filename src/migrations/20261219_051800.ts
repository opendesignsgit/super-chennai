import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE IF NOT EXISTS "alt_crumbs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"small_text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "hero_banner_alt" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"banner_image_id" integer,
  	"mobile_banner_image_id" integer,
  	"title" varchar DEFAULT '',
  	"small_title_text" varchar DEFAULT '',
  	"banner_link" varchar,
  	"open_in_new_tab" boolean DEFAULT false,
  	"enable_search" boolean DEFAULT true,
  	"block_name" varchar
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
  
  CREATE TABLE IF NOT EXISTS "_hero_banner_alt_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"banner_image_id" integer,
  	"mobile_banner_image_id" integer,
  	"title" varchar DEFAULT '',
  	"small_title_text" varchar DEFAULT '',
  	"banner_link" varchar,
  	"open_in_new_tab" boolean DEFAULT false,
  	"enable_search" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  DO $$ BEGIN
   ALTER TABLE "alt_crumbs" ADD CONSTRAINT "alt_crumbs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."hero_banner_alt"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "hero_banner_alt" ADD CONSTRAINT "hero_banner_alt_banner_image_id_media_id_fk" FOREIGN KEY ("banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "hero_banner_alt" ADD CONSTRAINT "hero_banner_alt_mobile_banner_image_id_media_id_fk" FOREIGN KEY ("mobile_banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "hero_banner_alt" ADD CONSTRAINT "hero_banner_alt_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_alt_crumbs_v" ADD CONSTRAINT "_alt_crumbs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_hero_banner_alt_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_hero_banner_alt_v" ADD CONSTRAINT "_hero_banner_alt_v_banner_image_id_media_id_fk" FOREIGN KEY ("banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_hero_banner_alt_v" ADD CONSTRAINT "_hero_banner_alt_v_mobile_banner_image_id_media_id_fk" FOREIGN KEY ("mobile_banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_hero_banner_alt_v" ADD CONSTRAINT "_hero_banner_alt_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  CREATE INDEX IF NOT EXISTS "alt_crumbs_order_idx" ON "alt_crumbs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "alt_crumbs_parent_id_idx" ON "alt_crumbs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "hero_banner_alt_order_idx" ON "hero_banner_alt" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "hero_banner_alt_parent_id_idx" ON "hero_banner_alt" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "hero_banner_alt_path_idx" ON "hero_banner_alt" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "hero_banner_alt_banner_image_idx" ON "hero_banner_alt" USING btree ("banner_image_id");
  CREATE INDEX IF NOT EXISTS "hero_banner_alt_mobile_banner_image_idx" ON "hero_banner_alt" USING btree ("mobile_banner_image_id");
  CREATE INDEX IF NOT EXISTS "_alt_crumbs_v_order_idx" ON "_alt_crumbs_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_alt_crumbs_v_parent_id_idx" ON "_alt_crumbs_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_hero_banner_alt_v_order_idx" ON "_hero_banner_alt_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_hero_banner_alt_v_parent_id_idx" ON "_hero_banner_alt_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_hero_banner_alt_v_path_idx" ON "_hero_banner_alt_v" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_hero_banner_alt_v_banner_image_idx" ON "_hero_banner_alt_v" USING btree ("banner_image_id");
  CREATE INDEX IF NOT EXISTS "_hero_banner_alt_v_mobile_banner_image_idx" ON "_hero_banner_alt_v" USING btree ("mobile_banner_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "alt_crumbs" CASCADE;
  DROP TABLE "hero_banner_alt" CASCADE;
  DROP TABLE "_alt_crumbs_v" CASCADE;
  DROP TABLE "_hero_banner_alt_v" CASCADE;`)
}
