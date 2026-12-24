import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_live_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_live_hero_links_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_live_blocks_social_reel_slider_content_type" AS ENUM('video', 'image');
  CREATE TYPE "public"."enum_live_blocks_main_page_banner_background_color" AS ENUM('gradient-1', 'gradient-2', 'gradient-3', 'gradient-4', 'gradient-5', 'gradient-6');
  CREATE TYPE "public"."enum_live_blocks_intro_text_block_marquee_text_size" AS ENUM('sm', 'lg');
  CREATE TYPE "public"."enum_live_blocks_intro_text_block_background_type" AS ENUM('none', 'background');
  CREATE TYPE "public"."enum_live_blocks_live_intror_section_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_live_blocks_live_intror_section_marquee_text_size" AS ENUM('sm', 'lg');
  CREATE TYPE "public"."enum_live_blocks_innovate_info_section_block_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_live_blocks_metro_madras_block_features_icon_type" AS ENUM('music', 'train', 'clock', 'location', 'star');
  CREATE TYPE "public"."enum_live_blocks_metro_the_details_block_details_icon_type" AS ENUM('calendar', 'clock', 'location', 'ticket', 'users');
  CREATE TYPE "public"."enum_live_blocks_metro_registration_block_status" AS ENUM('closed', 'open');
  CREATE TYPE "public"."enum_live_hero_type" AS ENUM('none', 'Defult');
  CREATE TYPE "public"."enum_live_hero_background_color" AS ENUM('gradient-1', 'gradient-2', 'gradient-3', 'gradient-4', 'gradient-5', 'gradient-6', 'gradient-7');
  CREATE TYPE "public"."enum__live_v_version_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__live_v_version_hero_links_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum__live_v_blocks_social_reel_slider_content_type" AS ENUM('video', 'image');
  CREATE TYPE "public"."enum__live_v_blocks_main_page_banner_background_color" AS ENUM('gradient-1', 'gradient-2', 'gradient-3', 'gradient-4', 'gradient-5', 'gradient-6');
  CREATE TYPE "public"."enum__live_v_blocks_intro_text_block_marquee_text_size" AS ENUM('sm', 'lg');
  CREATE TYPE "public"."enum__live_v_blocks_intro_text_block_background_type" AS ENUM('none', 'background');
  CREATE TYPE "public"."enum__live_v_blocks_live_intror_section_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__live_v_blocks_live_intror_section_marquee_text_size" AS ENUM('sm', 'lg');
  CREATE TYPE "public"."enum__live_v_blocks_innovate_info_section_block_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__live_v_blocks_metro_madras_block_features_icon_type" AS ENUM('music', 'train', 'clock', 'location', 'star');
  CREATE TYPE "public"."enum__live_v_blocks_metro_the_details_block_details_icon_type" AS ENUM('calendar', 'clock', 'location', 'ticket', 'users');
  CREATE TYPE "public"."enum__live_v_blocks_metro_registration_block_status" AS ENUM('closed', 'open');
  CREATE TYPE "public"."enum__live_v_version_hero_type" AS ENUM('none', 'Defult');
  CREATE TYPE "public"."enum__live_v_version_hero_background_color" AS ENUM('gradient-1', 'gradient-2', 'gradient-3', 'gradient-4', 'gradient-5', 'gradient-6', 'gradient-7');
  CREATE TABLE IF NOT EXISTS "pages_blocks_restaurants_block_sections_points_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_restaurants_block_sections_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"date" varchar,
  	"description" varchar,
  	"sub_description" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_restaurants_block_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_restaurants_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Notable Restaurants in Chennai',
  	"new_batch_days" numeric DEFAULT 30,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_modal_form_popup_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow_text" varchar DEFAULT 'Limited Seats Only • Register Now',
  	"heading" varchar DEFAULT 'Join Us for a Conversation with Karthik Kumar',
  	"event_date" varchar DEFAULT 'On 14th Nov',
  	"button_text" varchar DEFAULT 'Register Now',
  	"modal_heading" varchar DEFAULT 'Register to express interest',
  	"submit_button_text" varchar DEFAULT 'Submit',
  	"enable_otp" boolean DEFAULT true,
  	"api_endpoint" varchar DEFAULT '/api/arattai-register',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "visit_detail_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_id" integer,
  	"rating" numeric,
  	"know_more_label" varchar DEFAULT 'Know More',
  	"link1" varchar,
  	"view_location_label" varchar DEFAULT 'View Location',
  	"link2" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "visit_detail_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"background_text" varchar DEFAULT 'Visit  in Chennai  Visit  in Chennai',
  	"intro_heading" varchar DEFAULT 'Aromatic Burmese Curries',
  	"intro_description" varchar DEFAULT 'Taste the distinctive spice combination of Burmese chicken or vegetable curries, which are often milder and different from Indian curries.',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "vol_alt_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"alt_tag" varchar,
  	"title" varchar,
  	"subtitle" varchar,
  	"description" varchar,
  	"cta_label" varchar DEFAULT 'Explore More',
  	"link" varchar DEFAULT '/volunteer-in-chennai'
  );
  
  CREATE TABLE IF NOT EXISTS "vol_alt_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"running_text_line1" varchar DEFAULT 'BECOME A',
  	"running_text_line2" varchar DEFAULT 'VOLUNTEER',
  	"heading_small" varchar DEFAULT 'BECOME A',
  	"heading_main" varchar DEFAULT 'Volunteer',
  	"description" varchar DEFAULT 'Change things! Contribute your time and expertise to worthwhile causes in Chennai.',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "inv_r3_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_id" integer,
  	"bullets_text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "inv_r3_sec" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading_override" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "inv_r3_blk" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_heading" varchar DEFAULT 'Why Chennai? Key Investment Reasons',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_restaurants_block_sections_points_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_restaurants_block_sections_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"date" varchar,
  	"description" varchar,
  	"sub_description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_restaurants_block_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_restaurants_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Notable Restaurants in Chennai',
  	"new_batch_days" numeric DEFAULT 30,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_modal_form_popup_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow_text" varchar DEFAULT 'Limited Seats Only • Register Now',
  	"heading" varchar DEFAULT 'Join Us for a Conversation with Karthik Kumar',
  	"event_date" varchar DEFAULT 'On 14th Nov',
  	"button_text" varchar DEFAULT 'Register Now',
  	"modal_heading" varchar DEFAULT 'Register to express interest',
  	"submit_button_text" varchar DEFAULT 'Submit',
  	"enable_otp" boolean DEFAULT true,
  	"api_endpoint" varchar DEFAULT '/api/arattai-register',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_visit_detail_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_id" integer,
  	"rating" numeric,
  	"know_more_label" varchar DEFAULT 'Know More',
  	"link1" varchar,
  	"view_location_label" varchar DEFAULT 'View Location',
  	"link2" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_visit_detail_sections_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"background_text" varchar DEFAULT 'Visit  in Chennai  Visit  in Chennai',
  	"intro_heading" varchar DEFAULT 'Aromatic Burmese Curries',
  	"intro_description" varchar DEFAULT 'Taste the distinctive spice combination of Burmese chicken or vegetable curries, which are often milder and different from Indian curries.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_vol_alt_slides_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"alt_tag" varchar,
  	"title" varchar,
  	"subtitle" varchar,
  	"description" varchar,
  	"cta_label" varchar DEFAULT 'Explore More',
  	"link" varchar DEFAULT '/volunteer-in-chennai',
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_vol_alt_block_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"running_text_line1" varchar DEFAULT 'BECOME A',
  	"running_text_line2" varchar DEFAULT 'VOLUNTEER',
  	"heading_small" varchar DEFAULT 'BECOME A',
  	"heading_main" varchar DEFAULT 'Volunteer',
  	"description" varchar DEFAULT 'Change things! Contribute your time and expertise to worthwhile causes in Chennai.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_inv_r3_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_id" integer,
  	"bullets_text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_inv_r3_sec_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading_override" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_inv_r3_blk_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_heading" varchar DEFAULT 'Why Chennai? Key Investment Reasons',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_hero_links_link_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"desc" varchar,
  	"link" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_hero_links_link_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"link" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_content_image_id" integer,
  	"link_type" "enum_live_hero_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_live_hero_links_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_explore_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"place" varchar,
  	"image_id" integer,
  	"page_id" integer,
  	"custom_link" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_explore" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_fun_chennai_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"place" varchar,
  	"image_id" integer,
  	"page_id" integer,
  	"custom_link" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_fun_chennai" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_startup_chennai_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"description" varchar,
  	"page_id" integer,
  	"custom_link" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_startup_chennai" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_chennai_investments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_social_reel_slider_fallback_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_social_reel_slider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Social Chennai',
  	"description" varchar DEFAULT '  Make connections, participate, and add to Chennai s lively social events and community projects',
  	"content_type" "enum_live_blocks_social_reel_slider_content_type" DEFAULT 'video',
  	"show_video_thumbnail_only" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_became_a_volunteer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Become a',
  	"title" varchar DEFAULT 'Volunteer',
  	"description" varchar DEFAULT 'Change things! Contribute your time and expertise to worthwhile causes in Chennai.',
  	"page_id" integer,
  	"custom_link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_events_calendar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"description" varchar,
  	"page_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_hero_slider_block_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"mobile_image_id" integer,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_hero_slider_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_chezquizz_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_chezquizz" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Chenz Quiz',
  	"button_label" varchar DEFAULT 'Let''''s Go',
  	"button_link" varchar DEFAULT 'https://chenzquiz.superchennai.com/',
  	"open_in_new_tab" boolean DEFAULT false,
  	"central_sketch_id" integer,
  	"temple_sketch_id" integer,
  	"lighthouse_sketch_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_visitcategory_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"page_id" integer,
  	"custom_link" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_visitcategory" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_zig_zag_content_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"link_url" varchar,
  	"link_text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_zig_zag_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_volunteer_became_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_title" varchar,
  	"section_description" varchar,
  	"button_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_main_page_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"image_id" integer,
  	"background_color" "enum_live_blocks_main_page_banner_background_color" DEFAULT 'gradient-1',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_intro_text_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_marquee" boolean DEFAULT true,
  	"marquee_text" varchar,
  	"marquee_text_size" "enum_live_blocks_intro_text_block_marquee_text_size" DEFAULT 'sm',
  	"title" varchar,
  	"highlighted_text" varchar,
  	"description" varchar,
  	"background_type" "enum_live_blocks_intro_text_block_background_type" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_infography_food_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"page_id" integer,
  	"food_section_title" varchar,
  	"custom_link" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_infography" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_span" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_two_column_feature_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tech_image_id" integer,
  	"tech_title" varchar,
  	"tech_description" varchar,
  	"edu_image_id" integer,
  	"edu_title" varchar,
  	"edu_description" varchar,
  	"tech_link_url" varchar,
  	"tech_link_page_id" integer,
  	"edu_link_url" varchar,
  	"edu_link_page_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_utilities_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tab_title" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_utilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_content_zone_carousel_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_content_zone_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_live_intror_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"image_position" "enum_live_blocks_live_intror_section_image_position" DEFAULT 'right',
  	"image_id" integer,
  	"para_zero_live_section" varchar,
  	"paraone_live_section" varchar,
  	"para_two_live_section" varchar,
  	"show_marquee" boolean DEFAULT true,
  	"marquee_text" varchar,
  	"marquee_text_size" "enum_live_blocks_live_intror_section_marquee_text_size" DEFAULT 'sm',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_chennai_life_essentials_essentials" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"page_id" integer,
  	"image_id" integer
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_chennai_life_essentials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_investment_category_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"link" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_investment_category_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"background_image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_text_hover_image_section_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page_id" integer,
  	"custom_link" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_text_hover_image_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_trending_chennai_slider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Trending Chennai',
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_second_section_first_column" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"highlight" varchar,
  	"content" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_second_section_second_column" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"highlight" varchar,
  	"content" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_second_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Welcome to Super Chennai',
  	"sub_heading" varchar DEFAULT 'Chennai is India’s healthcare capital, SaaS capital, fintech capital, and automobile capital. Home to 7.5 million people, it is a 386-year-old city alive with heritage and vibing to the march of the future.',
  	"button_text" varchar DEFAULT 'Explore More',
  	"button_link" varchar DEFAULT '/about-us',
  	"icon_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_cricket_score_block_points_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"team_name" varchar,
  	"team_logo_id" integer,
  	"played" numeric DEFAULT 0,
  	"won" numeric DEFAULT 0,
  	"loss" numeric DEFAULT 0,
  	"no_result" numeric DEFAULT 0,
  	"net_run_rate" varchar DEFAULT '+0.000',
  	"points" numeric DEFAULT 0
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_cricket_score_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'IPL Cricket Updates',
  	"description" varchar,
  	"i_p_limage_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_conclave_super_chennai_block_meta_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_conclave_super_chennai_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Super Chennai Conclave',
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_conclave_about_block_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_conclave_about_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"background_ticker_text" varchar DEFAULT 'CONCLAVE -',
  	"image_id" integer,
  	"title" varchar DEFAULT 'Chennai CONCLAVE',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_conclave_agenda_block_agenda_items_speakers" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_conclave_agenda_block_agenda_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"display_id" varchar,
  	"start_time" varchar,
  	"end_time" varchar,
  	"title" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_conclave_agenda_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_heading" varchar DEFAULT 'OUR AGENDA',
  	"initial_visible_rows" numeric DEFAULT 4,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_conclave_speakers_block_speakers" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"designation" varchar,
  	"image_id" integer,
  	"description" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_conclave_speakers_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_heading" varchar DEFAULT 'Speakers',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_conclave_five_pillars_block_pillars_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_conclave_five_pillars_block_pillars" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"title" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_conclave_five_pillars_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_heading" varchar DEFAULT 'FIVE PILLARS OF SUPER CHENNAI',
  	"section_subheading" varchar DEFAULT 'The conclave is anchored around five interconnected pillars that define a truly world-class city.',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_conclave_cta_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"background_image_id" integer,
  	"logo_image_id" integer,
  	"date_text" varchar DEFAULT 'Feb 19, 2026',
  	"time_text" varchar DEFAULT 'Time: 09:30 AM Onwards',
  	"venue_text" varchar,
  	"enable_register_button" boolean DEFAULT false,
  	"button_text" varchar DEFAULT 'Register Now',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_conclave_partners_block_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"description_id" integer
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_conclave_partners_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_heading" varchar DEFAULT 'Partner',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_conclave_gallery_block_gallery_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_conclave_gallery_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"marquee_text" varchar DEFAULT 'Gallery',
  	"section_title" varchar DEFAULT 'Chennai Conclave 2026',
  	"section_description" varchar DEFAULT 'A collection of stage highlights, speaker sessions, interactions, and memento-giving moments from the conclave.',
  	"featured_event_link_url" varchar DEFAULT 'https://youtube.com/live/D8hBf-lK57c?feature=share',
  	"featured_event_image_id" integer,
  	"featured_event_date_number" varchar DEFAULT '19',
  	"featured_event_day_name" varchar DEFAULT 'Wednesday',
  	"featured_event_title" varchar DEFAULT 'Super Chennai Conclave 2026',
  	"featured_event_description" varchar,
  	"featured_event_tag" varchar DEFAULT 'Conclave',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_inner_page_hero_banner_block_breadcrumbs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"small_text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_inner_page_hero_banner_block" (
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
  
  CREATE TABLE IF NOT EXISTS "live_blocks_faq_section_block_faq_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_faq_section_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'FAQ',
  	"small_title_text" varchar DEFAULT 's',
  	"description" varchar DEFAULT 'Learn everything about Super Chennai and how it''''s shaping the city''''s future.',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_about_intro_block_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_about_intro_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'About Chennai City',
  	"marquee_text" varchar DEFAULT 'Super Chennai',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_about_welcome_super_chennai_block_new" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT '',
  	"subheading" varchar DEFAULT '',
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_vision_mission_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_about_foundations_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Foundations of Modern Chennai',
  	"image_id" integer,
  	"paragraph1" varchar DEFAULT 'The modern foundations of Chennai were laid on August 22, 1639, a date now proudly celebrated as Chennai Day. This moment marked the formal recognition of the region’s growth into an organized urban centre with expanding civic and economic importance.',
  	"paragraph2" varchar DEFAULT 'By 1640, key developments had begun to shape the city''''s layout and identity. Chennai steadily grew by integrating nearby villages, evolving into a connected and planned cityscape.',
  	"highlight_text" varchar DEFAULT 'In the decades that followed, the city laid the groundwork for many firsts',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_about_namma_chennai_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_id" varchar DEFAULT 'NumChennaiSec',
  	"main_header" varchar DEFAULT 'Chennai''''s',
  	"sub_header" varchar DEFAULT 'Soundtrack pulses with <br>kuthu, gaana, hip-hop <br>and indie beats.',
  	"paragraph1" varchar DEFAULT 'Its food scene is just as dynamic, from sushi bars to taco joints, <br>Korean cafés to soulful biryanis, where every meal is a mix of flavors as diverse as its people.',
  	"paragraph2" varchar DEFAULT 'Whether it’s skaters carving through the streets, surfers riding the waves, <br>or storytellers capturing moments, Chennai is a city in motion-always evolving, always alive. <br>This is Chennai redefined-bold, vibrant, and unapologetically modern. <br>Super Chennai isn’t just a place to live-it’s where the <br>future is being shaped,',
  	"tagline" varchar DEFAULT 'one beat, one bite, & <br>one breakthrough at a time.',
  	"footer_heading" varchar DEFAULT 'It’s hot. <br>It’s happening. <br>And it’s home.',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_about_why_chennai_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT '',
  	"subheading" varchar DEFAULT '',
  	"description" varchar DEFAULT '',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_invest_page_border_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_invest_page_tab_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_invest_page_slider_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_innovate_page_slider_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_innovate_info_section_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"main_image_id" integer,
  	"img_alt" varchar DEFAULT 'smart city chennai',
  	"image_position" "enum_live_blocks_innovate_info_section_block_image_position" DEFAULT 'left',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_imagewith_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'Key Highlights',
  	"main_image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_image_without_content_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'CHENNAI’S TECH PUZZLE: THE KEY PIECES',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_table_section_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'EV ZONES & SMART CORRIDORS',
  	"sub_title" varchar DEFAULT 'These companies have made Chennai their technology fortress:',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_inner_page_slider_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'Chennai’s tech pulse',
  	"sub_title" varchar DEFAULT 'Chennai''''s software development industry is drawing individuals from all over the world for work and business. With a knowledgeable staff, it positions itself as a major center for a range of IT solutions.',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_gallery_slider_with_popup_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Gallery',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_benefit_sections_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_intro_pink_text_with_content_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"background_watermark_text" varchar DEFAULT 'Work   in Chennai   Work   in Chennai',
  	"title" varchar DEFAULT 'Working in Chennai',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_work_network_section_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'Networking & Communities',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_health_care_hospitals_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"main_title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_restaurants_block_sections_points_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_restaurants_block_sections_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"date" varchar,
  	"description" varchar,
  	"sub_description" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_restaurants_block_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_restaurants_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Notable Restaurants in Chennai',
  	"new_batch_days" numeric DEFAULT 30,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_modal_form_popup_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow_text" varchar DEFAULT 'Limited Seats Only • Register Now',
  	"heading" varchar DEFAULT 'Join Us for a Conversation with Karthik Kumar',
  	"event_date" varchar DEFAULT 'On 14th Nov',
  	"button_text" varchar DEFAULT 'Register Now',
  	"modal_heading" varchar DEFAULT 'Register to express interest',
  	"submit_button_text" varchar DEFAULT 'Submit',
  	"enable_otp" boolean DEFAULT true,
  	"api_endpoint" varchar DEFAULT '/api/arattai-register',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_image_title_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_title" varchar,
  	"image_id" integer,
  	"img_alt" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_info_section_block_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"point" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_info_section_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon_id" integer,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_table_block_headers" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"header_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_table_block_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_table_block_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_table_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"table_title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_category_block_items_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"link" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_category_block_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"desc" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_category_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category_name" varchar,
  	"category_desc" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_llp_block_main_tabs_regions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"region_name" varchar,
  	"hero_image_id" integer
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_llp_block_main_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tab_title" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_llp_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_manifesto_section_block_slider_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"alt_text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_manifesto_section_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"top_header_title" varchar DEFAULT 'Manifesto in Your Hands',
  	"main_heading" varchar DEFAULT 'DELIVERING THE MANIFESTO IS NOW IN YOUR HANDS',
  	"paragraph1" varchar DEFAULT 'The future of Chennai is shaped by the aspirations of its people. Reason why, Super Chennai organised a day-long Conclave that brought together industry leaders, urban planners, administrators, thought leaders and citizens. The Conclave discussed and curated ideas across five defining pillars: Live, Work, Visit, Innovate and Invest.',
  	"sub_heading" varchar DEFAULT 'Live, Work, Visit, Innovate and Invest',
  	"paragraph2" varchar DEFAULT 'Suffice to say, incredible insights were collated. And they have been put together as a Manifesto on what the people wish for, from Super Chennai.',
  	"highlight_text" varchar DEFAULT 'Register your details to access and download the full manifesto.',
  	"button_text" varchar DEFAULT 'Download',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_metro_madras_block_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_metro_madras_block_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon_type" "enum_live_blocks_metro_madras_block_features_icon_type" DEFAULT 'music',
  	"custom_icon_id" integer
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_metro_madras_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"featured_image_id" integer,
  	"title" varchar DEFAULT 'METRO-VIL MADRAS DAY',
  	"subtitle" varchar DEFAULT 'Chennai’s First Midnight Musical Ride',
  	"quote_text" varchar DEFAULT '“Somewhere between the last Metro train and the first light of Madras Day, Chennai came together and sang.”',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_metro_the_details_block_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"icon_type" "enum_live_blocks_metro_the_details_block_details_icon_type" DEFAULT 'calendar',
  	"custom_icon_id" integer
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_metro_the_details_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'THE DETAILS',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_metro_experience_block_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_metro_experience_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"left_title" varchar DEFAULT 'THE EXPERIENCE',
  	"check_svg_code" varchar,
  	"right_title" varchar DEFAULT 'WHO CAN JOIN?',
  	"who_can_join_paragraph1" varchar DEFAULT 'Anyone who loves Chennai, music and a good sing-along!',
  	"who_can_join_paragraph2" varchar DEFAULT 'Limited Slots only, REGISTER NOW and don''''t miss the chance to be part of this exclusive Madras Day celebration',
  	"enable_button" boolean DEFAULT false,
  	"button_text" varchar DEFAULT 'REGISTER NOW',
  	"button_target_id" varchar DEFAULT 'registration-form',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_metro_guidelines_block_guidelines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_metro_guidelines_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'IMPORTANT INFORMATION',
  	"check_svg_code" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_metro_registration_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_id" varchar DEFAULT 'registration-form',
  	"featured_image_id" integer,
  	"status" "enum_live_blocks_metro_registration_block_status" DEFAULT 'closed',
  	"badge_text" varchar DEFAULT 'Closed',
  	"title" varchar DEFAULT 'REGISTRATION IS CLOSED',
  	"description" varchar DEFAULT 'Thank you for the overwhelming response! All available slots for Sing Along Metro have been completely filled.',
  	"info_box_title" varchar DEFAULT 'Missed your spot?',
  	"info_box_description" varchar DEFAULT 'Stay tuned to our social media channels for updates on upcoming slots, next editions, and live event announcements!',
  	"button_text" varchar DEFAULT 'REGISTRATIONS FULL',
  	"status_svg_code" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_kite_festival_about" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"featured_image_id" integer,
  	"tag_text" varchar DEFAULT 'About The Event',
  	"main_heading" varchar DEFAULT 'A Weekend of Kites, Colours & International Artistry',
  	"paragraph1" varchar DEFAULT 'For three days in August, the skies above Mamallapuram ECR will turn into a colorful spectacle as the <strong class="text-[#100f9a] font-semibold">5th Tamil Nadu International Kite Festival 2026</strong> brings together breathtaking kite creations, master flyers, giant installations, and vibrant family entertainment.',
  	"paragraph2" varchar DEFAULT 'Taking place at <strong class="text-[#100f9a]">TTDC Ocean View, Mamallapuram ECR</strong>, the festival features renowned participants from Thailand, Vietnam, Singapore, Malaysia, Indonesia, India, and beyond, creating an energetic international celebration along the coastline.',
  	"paragraph3" varchar DEFAULT 'With the open coastline of Mamallapuram as the backdrop, these larger-than-life kites create countless memorable moments for families, sightseers, and photography enthusiasts. The <strong class="text-[#100f9a]">World of Inflatable Show Kites</strong> further transforms the skyline into an airborne fantasy.',
  	"box_title" varchar DEFAULT 'A Perfect ECR Day Out',
  	"box_description" varchar DEFAULT 'Located along Mamallapuram''''s popular East Coast Road (ECR), the drive itself forms a pleasant weekend getaway for residents of Chennai and neighboring areas.',
  	"box_svg_code" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_kite_festival_highlights_highlights_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"desc" varchar,
  	"svg_code" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_kite_festival_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag_text" varchar DEFAULT 'Festival Attractions',
  	"main_heading" varchar DEFAULT 'More Than Just A Kite Show',
  	"description" varchar DEFAULT 'Explore the array of entertainment, culinary delights, and artistic exhibits planned across the three-day carnival.',
  	"banner_title" varchar DEFAULT 'Ready to experience Mamallapuram''''s sky?',
  	"banner_description" varchar DEFAULT 'Plan your family outing from 14 to 16 August at TTDC Ocean View grounds, ECR.',
  	"badge_text" varchar DEFAULT '14–16 August',
  	"badge_svg_code" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_namma_stories_videos_blockssss" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"contest_title" varchar DEFAULT 'Namma Stories Video Contest Results',
  	"winner_thumbnail_id" integer,
  	"runner_up1_thumbnail_id" integer,
  	"runner_up2_thumbnail_id" integer,
  	"nominees_title" varchar DEFAULT 'Namma Stories List of Nominees',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_namma_stories_news_article_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'Namma Stories',
  	"section_subtitle" varchar DEFAULT 'Stay updated with the latest images, videos, and highlights from SuperChennai’s events, announcements, and developments.',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_event_closed_notice_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"badge_text" varchar DEFAULT 'Event Closed',
  	"title" varchar DEFAULT 'This Event Has Ended',
  	"description" varchar DEFAULT 'Thank you for your interest! Registration for this event has now closed. Stay tuned for upcoming events and exciting opportunities from SuperChennai.',
  	"button_text" varchar DEFAULT 'View Upcoming Events',
  	"button_link" varchar DEFAULT '/superchennai-contest',
  	"bg_decoration_image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_car_rally_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"event_title" varchar DEFAULT 'Super Chennai Car Treasure Hunt',
  	"banner_image_id" integer,
  	"category_label" varchar DEFAULT 'Car Treasure Hunt',
  	"about_date_highlight" varchar DEFAULT 'Celebrating the Spirit of the City | August 17, 2025',
  	"about_content" jsonb,
  	"sidebar_details_date_label" varchar DEFAULT 'Sunday, August 17, 2025',
  	"sidebar_details_time_label" varchar DEFAULT '8:30 AM',
  	"sidebar_details_duration_label" varchar DEFAULT 'Duration : 2hrs',
  	"sidebar_details_capacity_label" varchar DEFAULT 'Up to 4 people per car',
  	"sidebar_details_price_label" varchar DEFAULT '₹1250 per car',
  	"sidebar_details_location_label" varchar DEFAULT 'Lady Andal School, Chetpet',
  	"sidebar_details_show_book_now" boolean DEFAULT false,
  	"sidebar_details_book_now_link" varchar DEFAULT '/carrallyform',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_namma_stories_gen_z_stage_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'Chennai, This is Your Stage.',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_why_join_super_chennai_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'WHY JOIN SUPER CHENNAI?',
  	"section_description" varchar DEFAULT 'We''''re creating a fresh digital movement powered by Gen Z creators who genuinely live the city. Whether you love street culture, fashion, cinema, hidden places, memes, or storytelling - this platform is for you.',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_how_to_join_timeline_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'HOW TO JOIN?',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_contact_sales_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'JOIN THE COLLECTIVE',
  	"subtext" varchar DEFAULT 'Submit your details and show us your Chennai through a 30-60 second reel. Auditions are officially open now.',
  	"hero_image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_super_chennai_quiz_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"event_title" varchar DEFAULT 'Super Chennai Quiz',
  	"banner_image_id" integer,
  	"about_content" jsonb,
  	"powered_by_logo_id" integer,
  	"sidebar_details_date_label" varchar DEFAULT 'Sunday, December 7, 2025',
  	"sidebar_details_time_label" varchar DEFAULT '2:00 PM',
  	"sidebar_details_location_label" varchar DEFAULT 'Sir Mutha Venkatasubba Rao Concert Hall, Chennai',
  	"sidebar_details_host_label" varchar DEFAULT 'Hosted by: Nawabzada Mohammed Asif Ali',
  	"sidebar_details_teams_label" varchar DEFAULT 'Teams: 2 members',
  	"sidebar_details_fee_label" varchar DEFAULT 'Fee: ₹199 per team',
  	"sidebar_details_register_route" varchar DEFAULT '/quizform',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_media_highlights_gallery_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'Media Highlights',
  	"ticker_text" varchar DEFAULT 'Gallery',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_a_i_art_challenge_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'ai art challenge',
  	"challenge_box_heading" varchar DEFAULT 'The Challenge',
  	"challenge_box_description" varchar DEFAULT 'Create AI art that reimagines Chennai''''s future, its food, people, culture, music, landmarks, or anything that makes this city pulse with life.',
  	"deal_box_heading" varchar DEFAULT 'The Deal',
  	"deal_box_contact_email" varchar DEFAULT 'hello@superchennai.com',
  	"payoff_box_heading" varchar DEFAULT 'The Payoff',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_arratai_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Arattai with',
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_global_search_filters_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_global_search_filters" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_global_search" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"placeholder_text" varchar DEFAULT 'Experience Chennai',
  	"button_text" varchar DEFAULT 'Search',
  	"enable_filters" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_popup_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"enable_popup" boolean DEFAULT true,
  	"is_global" boolean DEFAULT false,
  	"popup_image_id" integer,
  	"redirect_link" varchar DEFAULT '/',
  	"open_in_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_form_popup" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"description" varchar,
  	"button_text" varchar DEFAULT 'Enquire Now',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_lets_talk_chennai_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"main_title_line1" varchar DEFAULT 'Let’s talk',
  	"main_title_line2" varchar DEFAULT 'Chennai',
  	"description" varchar DEFAULT 'Let’s Talk Chennai is a celebration of the city we call home — its people, places, culture, creativity, energy, and everyday experiences. A space to explore what makes Chennai special, discover what’s happening around the city, and experience Chennai through different perspectives. From Visuals that capture its character, Trends that keep us connected, Ideas that inspire, Places that invite exploration, Champions who inspire us, Stories that bring people together, to Reels that capture Chennai in motion — every section brings a different side of the city to life.',
  	"tagline" varchar DEFAULT 'One city. Many voices. Endless stories. Let’s Talk Chennai. ❤️',
  	"button_text" varchar DEFAULT 'View More',
  	"button_link" varchar DEFAULT 'https://letstalkchennai.com/',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "live_blocks_become_a_volunteer_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'Become a Volunteer',
  	"main_description" varchar DEFAULT 'Join hands with Super Chennai to make a meaningful difference across the city. Explore our volunteer initiatives, contribute your time and skills, and be a part of our growing community.',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_version_hero_links_link_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"desc" varchar,
  	"link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_version_hero_links_link_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_version_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_content_image_id" integer,
  	"link_type" "enum__live_v_version_hero_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__live_v_version_hero_links_link_appearance" DEFAULT 'default',
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_explore_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"place" varchar,
  	"image_id" integer,
  	"page_id" integer,
  	"custom_link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_explore" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_fun_chennai_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"place" varchar,
  	"image_id" integer,
  	"page_id" integer,
  	"custom_link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_fun_chennai" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_startup_chennai_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"description" varchar,
  	"page_id" integer,
  	"custom_link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_startup_chennai" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_chennai_investments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_social_reel_slider_fallback_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_social_reel_slider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Social Chennai',
  	"description" varchar DEFAULT '  Make connections, participate, and add to Chennai s lively social events and community projects',
  	"content_type" "enum__live_v_blocks_social_reel_slider_content_type" DEFAULT 'video',
  	"show_video_thumbnail_only" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_became_a_volunteer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Become a',
  	"title" varchar DEFAULT 'Volunteer',
  	"description" varchar DEFAULT 'Change things! Contribute your time and expertise to worthwhile causes in Chennai.',
  	"page_id" integer,
  	"custom_link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_events_calendar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"description" varchar,
  	"page_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_hero_slider_block_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"mobile_image_id" integer,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_hero_slider_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_chezquizz_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_chezquizz" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Chenz Quiz',
  	"button_label" varchar DEFAULT 'Let''''s Go',
  	"button_link" varchar DEFAULT 'https://chenzquiz.superchennai.com/',
  	"open_in_new_tab" boolean DEFAULT false,
  	"central_sketch_id" integer,
  	"temple_sketch_id" integer,
  	"lighthouse_sketch_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_visitcategory_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"page_id" integer,
  	"custom_link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_visitcategory" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_zig_zag_content_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"link_url" varchar,
  	"link_text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_zig_zag_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_volunteer_became_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_title" varchar,
  	"section_description" varchar,
  	"button_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_main_page_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"image_id" integer,
  	"background_color" "enum__live_v_blocks_main_page_banner_background_color" DEFAULT 'gradient-1',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_intro_text_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_marquee" boolean DEFAULT true,
  	"marquee_text" varchar,
  	"marquee_text_size" "enum__live_v_blocks_intro_text_block_marquee_text_size" DEFAULT 'sm',
  	"title" varchar,
  	"highlighted_text" varchar,
  	"description" varchar,
  	"background_type" "enum__live_v_blocks_intro_text_block_background_type" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_infography_food_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"page_id" integer,
  	"food_section_title" varchar,
  	"custom_link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_infography" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_span" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_two_column_feature_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tech_image_id" integer,
  	"tech_title" varchar,
  	"tech_description" varchar,
  	"edu_image_id" integer,
  	"edu_title" varchar,
  	"edu_description" varchar,
  	"tech_link_url" varchar,
  	"tech_link_page_id" integer,
  	"edu_link_url" varchar,
  	"edu_link_page_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_utilities_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tab_title" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_utilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_content_zone_carousel_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_content_zone_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_live_intror_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"image_position" "enum__live_v_blocks_live_intror_section_image_position" DEFAULT 'right',
  	"image_id" integer,
  	"para_zero_live_section" varchar,
  	"paraone_live_section" varchar,
  	"para_two_live_section" varchar,
  	"show_marquee" boolean DEFAULT true,
  	"marquee_text" varchar,
  	"marquee_text_size" "enum__live_v_blocks_live_intror_section_marquee_text_size" DEFAULT 'sm',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_chennai_life_essentials_essentials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"page_id" integer,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_chennai_life_essentials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_investment_category_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_investment_category_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"background_image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_text_hover_image_section_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page_id" integer,
  	"custom_link" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_text_hover_image_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_trending_chennai_slider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Trending Chennai',
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_second_section_first_column" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"highlight" varchar,
  	"content" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_second_section_second_column" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"highlight" varchar,
  	"content" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_second_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Welcome to Super Chennai',
  	"sub_heading" varchar DEFAULT 'Chennai is India’s healthcare capital, SaaS capital, fintech capital, and automobile capital. Home to 7.5 million people, it is a 386-year-old city alive with heritage and vibing to the march of the future.',
  	"button_text" varchar DEFAULT 'Explore More',
  	"button_link" varchar DEFAULT '/about-us',
  	"icon_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_cricket_score_block_points_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"team_name" varchar,
  	"team_logo_id" integer,
  	"played" numeric DEFAULT 0,
  	"won" numeric DEFAULT 0,
  	"loss" numeric DEFAULT 0,
  	"no_result" numeric DEFAULT 0,
  	"net_run_rate" varchar DEFAULT '+0.000',
  	"points" numeric DEFAULT 0,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_cricket_score_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'IPL Cricket Updates',
  	"description" varchar,
  	"i_p_limage_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_conclave_super_chennai_block_meta_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_conclave_super_chennai_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Super Chennai Conclave',
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_conclave_about_block_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_conclave_about_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"background_ticker_text" varchar DEFAULT 'CONCLAVE -',
  	"image_id" integer,
  	"title" varchar DEFAULT 'Chennai CONCLAVE',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_conclave_agenda_block_agenda_items_speakers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_conclave_agenda_block_agenda_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"display_id" varchar,
  	"start_time" varchar,
  	"end_time" varchar,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_conclave_agenda_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_heading" varchar DEFAULT 'OUR AGENDA',
  	"initial_visible_rows" numeric DEFAULT 4,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_conclave_speakers_block_speakers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"designation" varchar,
  	"image_id" integer,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_conclave_speakers_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_heading" varchar DEFAULT 'Speakers',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_conclave_five_pillars_block_pillars_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_conclave_five_pillars_block_pillars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_conclave_five_pillars_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_heading" varchar DEFAULT 'FIVE PILLARS OF SUPER CHENNAI',
  	"section_subheading" varchar DEFAULT 'The conclave is anchored around five interconnected pillars that define a truly world-class city.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_conclave_cta_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"background_image_id" integer,
  	"logo_image_id" integer,
  	"date_text" varchar DEFAULT 'Feb 19, 2026',
  	"time_text" varchar DEFAULT 'Time: 09:30 AM Onwards',
  	"venue_text" varchar,
  	"enable_register_button" boolean DEFAULT false,
  	"button_text" varchar DEFAULT 'Register Now',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_conclave_partners_block_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"description_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_conclave_partners_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_heading" varchar DEFAULT 'Partner',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_conclave_gallery_block_gallery_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_conclave_gallery_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"marquee_text" varchar DEFAULT 'Gallery',
  	"section_title" varchar DEFAULT 'Chennai Conclave 2026',
  	"section_description" varchar DEFAULT 'A collection of stage highlights, speaker sessions, interactions, and memento-giving moments from the conclave.',
  	"featured_event_link_url" varchar DEFAULT 'https://youtube.com/live/D8hBf-lK57c?feature=share',
  	"featured_event_image_id" integer,
  	"featured_event_date_number" varchar DEFAULT '19',
  	"featured_event_day_name" varchar DEFAULT 'Wednesday',
  	"featured_event_title" varchar DEFAULT 'Super Chennai Conclave 2026',
  	"featured_event_description" varchar,
  	"featured_event_tag" varchar DEFAULT 'Conclave',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_inner_page_hero_banner_block_breadcrumbs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"small_text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_inner_page_hero_banner_block" (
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
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_faq_section_block_faq_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_faq_section_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'FAQ',
  	"small_title_text" varchar DEFAULT 's',
  	"description" varchar DEFAULT 'Learn everything about Super Chennai and how it''''s shaping the city''''s future.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_about_intro_block_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_about_intro_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'About Chennai City',
  	"marquee_text" varchar DEFAULT 'Super Chennai',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_about_welcome_super_chennai_block_new" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT '',
  	"subheading" varchar DEFAULT '',
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_vision_mission_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_about_foundations_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Foundations of Modern Chennai',
  	"image_id" integer,
  	"paragraph1" varchar DEFAULT 'The modern foundations of Chennai were laid on August 22, 1639, a date now proudly celebrated as Chennai Day. This moment marked the formal recognition of the region’s growth into an organized urban centre with expanding civic and economic importance.',
  	"paragraph2" varchar DEFAULT 'By 1640, key developments had begun to shape the city''''s layout and identity. Chennai steadily grew by integrating nearby villages, evolving into a connected and planned cityscape.',
  	"highlight_text" varchar DEFAULT 'In the decades that followed, the city laid the groundwork for many firsts',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_about_namma_chennai_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_id" varchar DEFAULT 'NumChennaiSec',
  	"main_header" varchar DEFAULT 'Chennai''''s',
  	"sub_header" varchar DEFAULT 'Soundtrack pulses with <br>kuthu, gaana, hip-hop <br>and indie beats.',
  	"paragraph1" varchar DEFAULT 'Its food scene is just as dynamic, from sushi bars to taco joints, <br>Korean cafés to soulful biryanis, where every meal is a mix of flavors as diverse as its people.',
  	"paragraph2" varchar DEFAULT 'Whether it’s skaters carving through the streets, surfers riding the waves, <br>or storytellers capturing moments, Chennai is a city in motion-always evolving, always alive. <br>This is Chennai redefined-bold, vibrant, and unapologetically modern. <br>Super Chennai isn’t just a place to live-it’s where the <br>future is being shaped,',
  	"tagline" varchar DEFAULT 'one beat, one bite, & <br>one breakthrough at a time.',
  	"footer_heading" varchar DEFAULT 'It’s hot. <br>It’s happening. <br>And it’s home.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_about_why_chennai_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT '',
  	"subheading" varchar DEFAULT '',
  	"description" varchar DEFAULT '',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_invest_page_border_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_invest_page_tab_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_invest_page_slider_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_innovate_page_slider_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_innovate_info_section_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"main_image_id" integer,
  	"img_alt" varchar DEFAULT 'smart city chennai',
  	"image_position" "enum__live_v_blocks_innovate_info_section_block_image_position" DEFAULT 'left',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_imagewith_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'Key Highlights',
  	"main_image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_image_without_content_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'CHENNAI’S TECH PUZZLE: THE KEY PIECES',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_table_section_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'EV ZONES & SMART CORRIDORS',
  	"sub_title" varchar DEFAULT 'These companies have made Chennai their technology fortress:',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_inner_page_slider_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'Chennai’s tech pulse',
  	"sub_title" varchar DEFAULT 'Chennai''''s software development industry is drawing individuals from all over the world for work and business. With a knowledgeable staff, it positions itself as a major center for a range of IT solutions.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_gallery_slider_with_popup_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Gallery',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_benefit_sections_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_intro_pink_text_with_content_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"background_watermark_text" varchar DEFAULT 'Work   in Chennai   Work   in Chennai',
  	"title" varchar DEFAULT 'Working in Chennai',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_work_network_section_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'Networking & Communities',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_health_care_hospitals_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"main_title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_restaurants_block_sections_points_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_restaurants_block_sections_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"date" varchar,
  	"description" varchar,
  	"sub_description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_restaurants_block_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_restaurants_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Notable Restaurants in Chennai',
  	"new_batch_days" numeric DEFAULT 30,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_modal_form_popup_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow_text" varchar DEFAULT 'Limited Seats Only • Register Now',
  	"heading" varchar DEFAULT 'Join Us for a Conversation with Karthik Kumar',
  	"event_date" varchar DEFAULT 'On 14th Nov',
  	"button_text" varchar DEFAULT 'Register Now',
  	"modal_heading" varchar DEFAULT 'Register to express interest',
  	"submit_button_text" varchar DEFAULT 'Submit',
  	"enable_otp" boolean DEFAULT true,
  	"api_endpoint" varchar DEFAULT '/api/arattai-register',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_image_title_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_title" varchar,
  	"image_id" integer,
  	"img_alt" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_info_section_block_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"point" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_info_section_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon_id" integer,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_table_block_headers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_table_block_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_table_block_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_table_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"table_title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_category_block_items_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_category_block_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"desc" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_category_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"category_name" varchar,
  	"category_desc" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_llp_block_main_tabs_regions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"region_name" varchar,
  	"hero_image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_llp_block_main_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tab_title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_llp_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_manifesto_section_block_slider_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"alt_text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_manifesto_section_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"top_header_title" varchar DEFAULT 'Manifesto in Your Hands',
  	"main_heading" varchar DEFAULT 'DELIVERING THE MANIFESTO IS NOW IN YOUR HANDS',
  	"paragraph1" varchar DEFAULT 'The future of Chennai is shaped by the aspirations of its people. Reason why, Super Chennai organised a day-long Conclave that brought together industry leaders, urban planners, administrators, thought leaders and citizens. The Conclave discussed and curated ideas across five defining pillars: Live, Work, Visit, Innovate and Invest.',
  	"sub_heading" varchar DEFAULT 'Live, Work, Visit, Innovate and Invest',
  	"paragraph2" varchar DEFAULT 'Suffice to say, incredible insights were collated. And they have been put together as a Manifesto on what the people wish for, from Super Chennai.',
  	"highlight_text" varchar DEFAULT 'Register your details to access and download the full manifesto.',
  	"button_text" varchar DEFAULT 'Download',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_metro_madras_block_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_metro_madras_block_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon_type" "enum__live_v_blocks_metro_madras_block_features_icon_type" DEFAULT 'music',
  	"custom_icon_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_metro_madras_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"featured_image_id" integer,
  	"title" varchar DEFAULT 'METRO-VIL MADRAS DAY',
  	"subtitle" varchar DEFAULT 'Chennai’s First Midnight Musical Ride',
  	"quote_text" varchar DEFAULT '“Somewhere between the last Metro train and the first light of Madras Day, Chennai came together and sang.”',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_metro_the_details_block_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"icon_type" "enum__live_v_blocks_metro_the_details_block_details_icon_type" DEFAULT 'calendar',
  	"custom_icon_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_metro_the_details_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'THE DETAILS',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_metro_experience_block_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_metro_experience_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"left_title" varchar DEFAULT 'THE EXPERIENCE',
  	"check_svg_code" varchar,
  	"right_title" varchar DEFAULT 'WHO CAN JOIN?',
  	"who_can_join_paragraph1" varchar DEFAULT 'Anyone who loves Chennai, music and a good sing-along!',
  	"who_can_join_paragraph2" varchar DEFAULT 'Limited Slots only, REGISTER NOW and don''''t miss the chance to be part of this exclusive Madras Day celebration',
  	"enable_button" boolean DEFAULT false,
  	"button_text" varchar DEFAULT 'REGISTER NOW',
  	"button_target_id" varchar DEFAULT 'registration-form',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_metro_guidelines_block_guidelines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_metro_guidelines_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'IMPORTANT INFORMATION',
  	"check_svg_code" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_metro_registration_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_id" varchar DEFAULT 'registration-form',
  	"featured_image_id" integer,
  	"status" "enum__live_v_blocks_metro_registration_block_status" DEFAULT 'closed',
  	"badge_text" varchar DEFAULT 'Closed',
  	"title" varchar DEFAULT 'REGISTRATION IS CLOSED',
  	"description" varchar DEFAULT 'Thank you for the overwhelming response! All available slots for Sing Along Metro have been completely filled.',
  	"info_box_title" varchar DEFAULT 'Missed your spot?',
  	"info_box_description" varchar DEFAULT 'Stay tuned to our social media channels for updates on upcoming slots, next editions, and live event announcements!',
  	"button_text" varchar DEFAULT 'REGISTRATIONS FULL',
  	"status_svg_code" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_kite_festival_about" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"featured_image_id" integer,
  	"tag_text" varchar DEFAULT 'About The Event',
  	"main_heading" varchar DEFAULT 'A Weekend of Kites, Colours & International Artistry',
  	"paragraph1" varchar DEFAULT 'For three days in August, the skies above Mamallapuram ECR will turn into a colorful spectacle as the <strong class="text-[#100f9a] font-semibold">5th Tamil Nadu International Kite Festival 2026</strong> brings together breathtaking kite creations, master flyers, giant installations, and vibrant family entertainment.',
  	"paragraph2" varchar DEFAULT 'Taking place at <strong class="text-[#100f9a]">TTDC Ocean View, Mamallapuram ECR</strong>, the festival features renowned participants from Thailand, Vietnam, Singapore, Malaysia, Indonesia, India, and beyond, creating an energetic international celebration along the coastline.',
  	"paragraph3" varchar DEFAULT 'With the open coastline of Mamallapuram as the backdrop, these larger-than-life kites create countless memorable moments for families, sightseers, and photography enthusiasts. The <strong class="text-[#100f9a]">World of Inflatable Show Kites</strong> further transforms the skyline into an airborne fantasy.',
  	"box_title" varchar DEFAULT 'A Perfect ECR Day Out',
  	"box_description" varchar DEFAULT 'Located along Mamallapuram''''s popular East Coast Road (ECR), the drive itself forms a pleasant weekend getaway for residents of Chennai and neighboring areas.',
  	"box_svg_code" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_kite_festival_highlights_highlights_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"desc" varchar,
  	"svg_code" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_kite_festival_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag_text" varchar DEFAULT 'Festival Attractions',
  	"main_heading" varchar DEFAULT 'More Than Just A Kite Show',
  	"description" varchar DEFAULT 'Explore the array of entertainment, culinary delights, and artistic exhibits planned across the three-day carnival.',
  	"banner_title" varchar DEFAULT 'Ready to experience Mamallapuram''''s sky?',
  	"banner_description" varchar DEFAULT 'Plan your family outing from 14 to 16 August at TTDC Ocean View grounds, ECR.',
  	"badge_text" varchar DEFAULT '14–16 August',
  	"badge_svg_code" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_namma_stories_videos_blockssss" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"contest_title" varchar DEFAULT 'Namma Stories Video Contest Results',
  	"winner_thumbnail_id" integer,
  	"runner_up1_thumbnail_id" integer,
  	"runner_up2_thumbnail_id" integer,
  	"nominees_title" varchar DEFAULT 'Namma Stories List of Nominees',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_namma_stories_news_article_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'Namma Stories',
  	"section_subtitle" varchar DEFAULT 'Stay updated with the latest images, videos, and highlights from SuperChennai’s events, announcements, and developments.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_event_closed_notice_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"badge_text" varchar DEFAULT 'Event Closed',
  	"title" varchar DEFAULT 'This Event Has Ended',
  	"description" varchar DEFAULT 'Thank you for your interest! Registration for this event has now closed. Stay tuned for upcoming events and exciting opportunities from SuperChennai.',
  	"button_text" varchar DEFAULT 'View Upcoming Events',
  	"button_link" varchar DEFAULT '/superchennai-contest',
  	"bg_decoration_image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_car_rally_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"event_title" varchar DEFAULT 'Super Chennai Car Treasure Hunt',
  	"banner_image_id" integer,
  	"category_label" varchar DEFAULT 'Car Treasure Hunt',
  	"about_date_highlight" varchar DEFAULT 'Celebrating the Spirit of the City | August 17, 2025',
  	"about_content" jsonb,
  	"sidebar_details_date_label" varchar DEFAULT 'Sunday, August 17, 2025',
  	"sidebar_details_time_label" varchar DEFAULT '8:30 AM',
  	"sidebar_details_duration_label" varchar DEFAULT 'Duration : 2hrs',
  	"sidebar_details_capacity_label" varchar DEFAULT 'Up to 4 people per car',
  	"sidebar_details_price_label" varchar DEFAULT '₹1250 per car',
  	"sidebar_details_location_label" varchar DEFAULT 'Lady Andal School, Chetpet',
  	"sidebar_details_show_book_now" boolean DEFAULT false,
  	"sidebar_details_book_now_link" varchar DEFAULT '/carrallyform',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_namma_stories_gen_z_stage_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'Chennai, This is Your Stage.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_why_join_super_chennai_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'WHY JOIN SUPER CHENNAI?',
  	"section_description" varchar DEFAULT 'We''''re creating a fresh digital movement powered by Gen Z creators who genuinely live the city. Whether you love street culture, fashion, cinema, hidden places, memes, or storytelling - this platform is for you.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_how_to_join_timeline_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'HOW TO JOIN?',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_contact_sales_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'JOIN THE COLLECTIVE',
  	"subtext" varchar DEFAULT 'Submit your details and show us your Chennai through a 30-60 second reel. Auditions are officially open now.',
  	"hero_image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_super_chennai_quiz_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"event_title" varchar DEFAULT 'Super Chennai Quiz',
  	"banner_image_id" integer,
  	"about_content" jsonb,
  	"powered_by_logo_id" integer,
  	"sidebar_details_date_label" varchar DEFAULT 'Sunday, December 7, 2025',
  	"sidebar_details_time_label" varchar DEFAULT '2:00 PM',
  	"sidebar_details_location_label" varchar DEFAULT 'Sir Mutha Venkatasubba Rao Concert Hall, Chennai',
  	"sidebar_details_host_label" varchar DEFAULT 'Hosted by: Nawabzada Mohammed Asif Ali',
  	"sidebar_details_teams_label" varchar DEFAULT 'Teams: 2 members',
  	"sidebar_details_fee_label" varchar DEFAULT 'Fee: ₹199 per team',
  	"sidebar_details_register_route" varchar DEFAULT '/quizform',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_media_highlights_gallery_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'Media Highlights',
  	"ticker_text" varchar DEFAULT 'Gallery',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_a_i_art_challenge_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'ai art challenge',
  	"challenge_box_heading" varchar DEFAULT 'The Challenge',
  	"challenge_box_description" varchar DEFAULT 'Create AI art that reimagines Chennai''''s future, its food, people, culture, music, landmarks, or anything that makes this city pulse with life.',
  	"deal_box_heading" varchar DEFAULT 'The Deal',
  	"deal_box_contact_email" varchar DEFAULT 'hello@superchennai.com',
  	"payoff_box_heading" varchar DEFAULT 'The Payoff',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_arratai_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Arattai with',
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_global_search_filters_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_global_search_filters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_global_search" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"placeholder_text" varchar DEFAULT 'Experience Chennai',
  	"button_text" varchar DEFAULT 'Search',
  	"enable_filters" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_popup_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"enable_popup" boolean DEFAULT true,
  	"is_global" boolean DEFAULT false,
  	"popup_image_id" integer,
  	"redirect_link" varchar DEFAULT '/',
  	"open_in_new_tab" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_form_popup" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"description" varchar,
  	"button_text" varchar DEFAULT 'Enquire Now',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_lets_talk_chennai_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"main_title_line1" varchar DEFAULT 'Let’s talk',
  	"main_title_line2" varchar DEFAULT 'Chennai',
  	"description" varchar DEFAULT 'Let’s Talk Chennai is a celebration of the city we call home — its people, places, culture, creativity, energy, and everyday experiences. A space to explore what makes Chennai special, discover what’s happening around the city, and experience Chennai through different perspectives. From Visuals that capture its character, Trends that keep us connected, Ideas that inspire, Places that invite exploration, Champions who inspire us, Stories that bring people together, to Reels that capture Chennai in motion — every section brings a different side of the city to life.',
  	"tagline" varchar DEFAULT 'One city. Many voices. Endless stories. Let’s Talk Chennai. ❤️',
  	"button_text" varchar DEFAULT 'View More',
  	"button_link" varchar DEFAULT 'https://letstalkchennai.com/',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_blocks_become_a_volunteer_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'Become a Volunteer',
  	"main_description" varchar DEFAULT 'Join hands with Super Chennai to make a meaningful difference across the city. Explore our volunteer initiatives, contribute your time and skills, and be a part of our growing community.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "live_populated_authors" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_version_populated_authors" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "live_populated_authors" CASCADE;
  DROP TABLE "_live_v_version_populated_authors" CASCADE;
  ALTER TABLE "wsc_cols" DROP CONSTRAINT "wsc_cols_parent_id_fk";
  
  ALTER TABLE "vis_mis_c" DROP CONSTRAINT "vis_mis_c_parent_id_fk";
  
  ALTER TABLE "fnd_pts" DROP CONSTRAINT "fnd_pts_parent_id_fk";
  
  ALTER TABLE "wc_tabs" DROP CONSTRAINT "wc_tabs_parent_id_fk";
  
  ALTER TABLE "t_info_secs" DROP CONSTRAINT "t_info_secs_parent_id_fk";
  
  ALTER TABLE "ut_tabs" DROP CONSTRAINT "ut_tabs_parent_id_fk";
  
  ALTER TABLE "inv_slides" DROP CONSTRAINT "inv_slides_parent_id_fk";
  
  ALTER TABLE "inn_slides" DROP CONSTRAINT "inn_slides_parent_id_fk";
  
  ALTER TABLE "info_items" DROP CONSTRAINT "info_items_parent_id_fk";
  
  ALTER TABLE "iwc_cb" DROP CONSTRAINT "iwc_cb_parent_id_fk";
  
  ALTER TABLE "tp_p" DROP CONSTRAINT "tp_p_parent_id_fk";
  
  ALTER TABLE "tp_cards" DROP CONSTRAINT "tp_cards_parent_id_fk";
  
  ALTER TABLE "ev_h" DROP CONSTRAINT "ev_h_parent_id_fk";
  
  ALTER TABLE "ev_r" DROP CONSTRAINT "ev_r_parent_id_fk";
  
  ALTER TABLE "in_sld_c" DROP CONSTRAINT "in_sld_c_parent_id_fk";
  
  ALTER TABLE "bs_sec" DROP CONSTRAINT "bs_sec_parent_id_fk";
  
  ALTER TABLE "wi_paras" DROP CONSTRAINT "wi_paras_parent_id_fk";
  
  ALTER TABLE "nc_data" DROP CONSTRAINT "nc_data_parent_id_fk";
  
  ALTER TABLE "hch_cat" DROP CONSTRAINT "hch_cat_parent_id_fk";
  
  ALTER TABLE "ns_videos" DROP CONSTRAINT "ns_videos_parent_id_fk";
  
  ALTER TABLE "nsc_epaper_items" DROP CONSTRAINT "nsc_epaper_items_parent_id_fk";
  
  ALTER TABLE "nsc_news_articles" DROP CONSTRAINT "nsc_news_articles_parent_id_fk";
  
  ALTER TABLE "genz_col1_paras" DROP CONSTRAINT "genz_col1_paras_parent_id_fk";
  
  ALTER TABLE "genz_col2_paras" DROP CONSTRAINT "genz_col2_paras_parent_id_fk";
  
  ALTER TABLE "sc_benefits_cards" DROP CONSTRAINT "sc_benefits_cards_parent_id_fk";
  
  ALTER TABLE "sc_join_steps" DROP CONSTRAINT "sc_join_steps_parent_id_fk";
  
  ALTER TABLE "sc_media_gallery" DROP CONSTRAINT "sc_media_gallery_parent_id_fk";
  
  ALTER TABLE "sc_ai_intro_paras" DROP CONSTRAINT "sc_ai_intro_paras_parent_id_fk";
  
  ALTER TABLE "sc_ai_deal_items" DROP CONSTRAINT "sc_ai_deal_items_parent_id_fk";
  
  ALTER TABLE "sc_ai_payoff_items" DROP CONSTRAINT "sc_ai_payoff_items_parent_id_fk";
  
  ALTER TABLE "sc_ai_closing_paras" DROP CONSTRAINT "sc_ai_closing_paras_parent_id_fk";
  
  ALTER TABLE "sc_vol_sections" DROP CONSTRAINT "sc_vol_sections_parent_id_fk";
  
  ALTER TABLE "_wsc_cols_v" DROP CONSTRAINT "_wsc_cols_v_parent_id_fk";
  
  ALTER TABLE "_vis_mis_c_v" DROP CONSTRAINT "_vis_mis_c_v_parent_id_fk";
  
  ALTER TABLE "_fnd_pts_v" DROP CONSTRAINT "_fnd_pts_v_parent_id_fk";
  
  ALTER TABLE "_wc_tabs_v" DROP CONSTRAINT "_wc_tabs_v_parent_id_fk";
  
  ALTER TABLE "_t_info_secs_v" DROP CONSTRAINT "_t_info_secs_v_parent_id_fk";
  
  ALTER TABLE "_ut_tabs_v" DROP CONSTRAINT "_ut_tabs_v_parent_id_fk";
  
  ALTER TABLE "_inv_slides_v" DROP CONSTRAINT "_inv_slides_v_parent_id_fk";
  
  ALTER TABLE "_inn_slides_v" DROP CONSTRAINT "_inn_slides_v_parent_id_fk";
  
  ALTER TABLE "_info_items_v" DROP CONSTRAINT "_info_items_v_parent_id_fk";
  
  ALTER TABLE "_iwc_cb_v" DROP CONSTRAINT "_iwc_cb_v_parent_id_fk";
  
  ALTER TABLE "_tp_p_v" DROP CONSTRAINT "_tp_p_v_parent_id_fk";
  
  ALTER TABLE "_tp_cards_v" DROP CONSTRAINT "_tp_cards_v_parent_id_fk";
  
  ALTER TABLE "_ev_h_v" DROP CONSTRAINT "_ev_h_v_parent_id_fk";
  
  ALTER TABLE "_ev_r_v" DROP CONSTRAINT "_ev_r_v_parent_id_fk";
  
  ALTER TABLE "_in_sld_c_v" DROP CONSTRAINT "_in_sld_c_v_parent_id_fk";
  
  ALTER TABLE "_bs_sec_v" DROP CONSTRAINT "_bs_sec_v_parent_id_fk";
  
  ALTER TABLE "_wi_paras_v" DROP CONSTRAINT "_wi_paras_v_parent_id_fk";
  
  ALTER TABLE "_nc_data_v" DROP CONSTRAINT "_nc_data_v_parent_id_fk";
  
  ALTER TABLE "_hch_cat_v" DROP CONSTRAINT "_hch_cat_v_parent_id_fk";
  
  ALTER TABLE "_ns_videos_v" DROP CONSTRAINT "_ns_videos_v_parent_id_fk";
  
  ALTER TABLE "_nsc_epaper_items_v" DROP CONSTRAINT "_nsc_epaper_items_v_parent_id_fk";
  
  ALTER TABLE "_nsc_news_articles_v" DROP CONSTRAINT "_nsc_news_articles_v_parent_id_fk";
  
  ALTER TABLE "_genz_col1_paras_v" DROP CONSTRAINT "_genz_col1_paras_v_parent_id_fk";
  
  ALTER TABLE "_genz_col2_paras_v" DROP CONSTRAINT "_genz_col2_paras_v_parent_id_fk";
  
  ALTER TABLE "_sc_benefits_cards_v" DROP CONSTRAINT "_sc_benefits_cards_v_parent_id_fk";
  
  ALTER TABLE "_sc_join_steps_v" DROP CONSTRAINT "_sc_join_steps_v_parent_id_fk";
  
  ALTER TABLE "_sc_media_gallery_v" DROP CONSTRAINT "_sc_media_gallery_v_parent_id_fk";
  
  ALTER TABLE "_sc_ai_intro_paras_v" DROP CONSTRAINT "_sc_ai_intro_paras_v_parent_id_fk";
  
  ALTER TABLE "_sc_ai_deal_items_v" DROP CONSTRAINT "_sc_ai_deal_items_v_parent_id_fk";
  
  ALTER TABLE "_sc_ai_payoff_items_v" DROP CONSTRAINT "_sc_ai_payoff_items_v_parent_id_fk";
  
  ALTER TABLE "_sc_ai_closing_paras_v" DROP CONSTRAINT "_sc_ai_closing_paras_v_parent_id_fk";
  
  ALTER TABLE "_sc_vol_sections_v" DROP CONSTRAINT "_sc_vol_sections_v_parent_id_fk";
  
  ALTER TABLE "live" DROP CONSTRAINT "live_featured_image_id_media_id_fk";
  
  ALTER TABLE "live_rels" DROP CONSTRAINT "live_rels_live_fk";
  
  ALTER TABLE "live_rels" DROP CONSTRAINT "live_rels_categories_fk";
  
  ALTER TABLE "live_rels" DROP CONSTRAINT "live_rels_users_fk";
  
  ALTER TABLE "_live_v" DROP CONSTRAINT "_live_v_version_featured_image_id_media_id_fk";
  
  ALTER TABLE "_live_v_rels" DROP CONSTRAINT "_live_v_rels_live_fk";
  
  ALTER TABLE "_live_v_rels" DROP CONSTRAINT "_live_v_rels_categories_fk";
  
  ALTER TABLE "_live_v_rels" DROP CONSTRAINT "_live_v_rels_users_fk";
  
  DROP INDEX IF EXISTS "vis_mis_c_icon_idx";
  DROP INDEX IF EXISTS "wc_tabs_image_idx";
  DROP INDEX IF EXISTS "t_info_secs_icon_image_idx";
  DROP INDEX IF EXISTS "ut_tabs_icon_idx";
  DROP INDEX IF EXISTS "inv_slides_image_idx";
  DROP INDEX IF EXISTS "inn_slides_image_idx";
  DROP INDEX IF EXISTS "info_items_icon_idx";
  DROP INDEX IF EXISTS "in_sld_c_image_idx";
  DROP INDEX IF EXISTS "bs_items_imgs_idx";
  DROP INDEX IF EXISTS "bs_sec_image_idx";
  DROP INDEX IF EXISTS "ns_videos_thumbnail_idx";
  DROP INDEX IF EXISTS "nsc_epaper_items_thumbnail_idx";
  DROP INDEX IF EXISTS "nsc_epaper_items_popup_image_idx";
  DROP INDEX IF EXISTS "nsc_news_articles_thumbnail_idx";
  DROP INDEX IF EXISTS "sc_benefits_cards_card_icon_idx";
  DROP INDEX IF EXISTS "sc_join_steps_step_icon_idx";
  DROP INDEX IF EXISTS "sc_media_gallery_image_idx";
  DROP INDEX IF EXISTS "sc_vol_sections_image_idx";
  DROP INDEX IF EXISTS "_vis_mis_c_v_icon_idx";
  DROP INDEX IF EXISTS "_wc_tabs_v_image_idx";
  DROP INDEX IF EXISTS "_t_info_secs_v_icon_image_idx";
  DROP INDEX IF EXISTS "_ut_tabs_v_icon_idx";
  DROP INDEX IF EXISTS "_inv_slides_v_image_idx";
  DROP INDEX IF EXISTS "_inn_slides_v_image_idx";
  DROP INDEX IF EXISTS "_info_items_v_icon_idx";
  DROP INDEX IF EXISTS "_in_sld_c_v_image_idx";
  DROP INDEX IF EXISTS "_bs_items_v_imgs_idx";
  DROP INDEX IF EXISTS "_bs_sec_v_image_idx";
  DROP INDEX IF EXISTS "_ns_videos_v_thumbnail_idx";
  DROP INDEX IF EXISTS "_nsc_epaper_items_v_thumbnail_idx";
  DROP INDEX IF EXISTS "_nsc_epaper_items_v_popup_image_idx";
  DROP INDEX IF EXISTS "_nsc_news_articles_v_thumbnail_idx";
  DROP INDEX IF EXISTS "_sc_benefits_cards_v_card_icon_idx";
  DROP INDEX IF EXISTS "_sc_join_steps_v_step_icon_idx";
  DROP INDEX IF EXISTS "_sc_media_gallery_v_image_idx";
  DROP INDEX IF EXISTS "_sc_vol_sections_v_image_idx";
  DROP INDEX IF EXISTS "live_hero_image_idx";
  DROP INDEX IF EXISTS "live_featured_image_idx";
  DROP INDEX IF EXISTS "live_rels_live_id_idx";
  DROP INDEX IF EXISTS "live_rels_categories_id_idx";
  DROP INDEX IF EXISTS "live_rels_users_id_idx";
  DROP INDEX IF EXISTS "_live_v_version_version_hero_image_idx";
  DROP INDEX IF EXISTS "_live_v_version_version_featured_image_idx";
  DROP INDEX IF EXISTS "_live_v_rels_live_id_idx";
  DROP INDEX IF EXISTS "_live_v_rels_categories_id_idx";
  DROP INDEX IF EXISTS "_live_v_rels_users_id_idx";
  ALTER TABLE "pages_hero_links_link_gallery" ADD COLUMN "link" varchar;
  ALTER TABLE "_pages_v_version_hero_links_link_gallery" ADD COLUMN "link" varchar;
  ALTER TABLE "live" ADD COLUMN "hero_type" "enum_live_hero_type" DEFAULT 'Defult';
  ALTER TABLE "live" ADD COLUMN "hero_heading" varchar;
  ALTER TABLE "live" ADD COLUMN "hero_background_color" "enum_live_hero_background_color" DEFAULT 'gradient-1';
  ALTER TABLE "live_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "live_rels" ADD COLUMN "posts_id" integer;
  ALTER TABLE "live_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "_live_v" ADD COLUMN "version_hero_type" "enum__live_v_version_hero_type" DEFAULT 'Defult';
  ALTER TABLE "_live_v" ADD COLUMN "version_hero_heading" varchar;
  ALTER TABLE "_live_v" ADD COLUMN "version_hero_background_color" "enum__live_v_version_hero_background_color" DEFAULT 'gradient-1';
  ALTER TABLE "_live_v_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "_live_v_rels" ADD COLUMN "posts_id" integer;
  ALTER TABLE "_live_v_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "header_nav_items_link_gallery" ADD COLUMN "link" varchar;
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_restaurants_block_sections_points_locations" ADD CONSTRAINT "pages_blocks_restaurants_block_sections_points_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_restaurants_block_sections_points"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_restaurants_block_sections_points" ADD CONSTRAINT "pages_blocks_restaurants_block_sections_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_restaurants_block_sections"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_restaurants_block_sections" ADD CONSTRAINT "pages_blocks_restaurants_block_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_restaurants_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_restaurants_block" ADD CONSTRAINT "pages_blocks_restaurants_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_modal_form_popup_block" ADD CONSTRAINT "pages_blocks_modal_form_popup_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "visit_detail_items" ADD CONSTRAINT "visit_detail_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "visit_detail_items" ADD CONSTRAINT "visit_detail_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."visit_detail_sections"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "visit_detail_sections" ADD CONSTRAINT "visit_detail_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "vol_alt_slides" ADD CONSTRAINT "vol_alt_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "vol_alt_slides" ADD CONSTRAINT "vol_alt_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."vol_alt_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "vol_alt_block" ADD CONSTRAINT "vol_alt_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "inv_r3_items" ADD CONSTRAINT "inv_r3_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "inv_r3_items" ADD CONSTRAINT "inv_r3_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."inv_r3_sec"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "inv_r3_sec" ADD CONSTRAINT "inv_r3_sec_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."inv_r3_blk"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "inv_r3_blk" ADD CONSTRAINT "inv_r3_blk_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_restaurants_block_sections_points_locations" ADD CONSTRAINT "_pages_v_blocks_restaurants_block_sections_points_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_restaurants_block_sections_points"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_restaurants_block_sections_points" ADD CONSTRAINT "_pages_v_blocks_restaurants_block_sections_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_restaurants_block_sections"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_restaurants_block_sections" ADD CONSTRAINT "_pages_v_blocks_restaurants_block_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_restaurants_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_restaurants_block" ADD CONSTRAINT "_pages_v_blocks_restaurants_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_modal_form_popup_block" ADD CONSTRAINT "_pages_v_blocks_modal_form_popup_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_visit_detail_items_v" ADD CONSTRAINT "_visit_detail_items_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_visit_detail_items_v" ADD CONSTRAINT "_visit_detail_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_visit_detail_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_visit_detail_sections_v" ADD CONSTRAINT "_visit_detail_sections_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_vol_alt_slides_v" ADD CONSTRAINT "_vol_alt_slides_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_vol_alt_slides_v" ADD CONSTRAINT "_vol_alt_slides_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_vol_alt_block_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_vol_alt_block_v" ADD CONSTRAINT "_vol_alt_block_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_inv_r3_items_v" ADD CONSTRAINT "_inv_r3_items_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_inv_r3_items_v" ADD CONSTRAINT "_inv_r3_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_inv_r3_sec_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_inv_r3_sec_v" ADD CONSTRAINT "_inv_r3_sec_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_inv_r3_blk_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_inv_r3_blk_v" ADD CONSTRAINT "_inv_r3_blk_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_hero_links_link_content" ADD CONSTRAINT "live_hero_links_link_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_hero_links"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_hero_links_link_gallery" ADD CONSTRAINT "live_hero_links_link_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_hero_links_link_gallery" ADD CONSTRAINT "live_hero_links_link_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_hero_links"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_hero_links" ADD CONSTRAINT "live_hero_links_link_content_image_id_media_id_fk" FOREIGN KEY ("link_content_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_hero_links" ADD CONSTRAINT "live_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_explore_cards" ADD CONSTRAINT "live_blocks_explore_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_explore_cards" ADD CONSTRAINT "live_blocks_explore_cards_page_id_visits_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."visits"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_explore_cards" ADD CONSTRAINT "live_blocks_explore_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_explore"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_explore" ADD CONSTRAINT "live_blocks_explore_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_fun_chennai_cards" ADD CONSTRAINT "live_blocks_fun_chennai_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_fun_chennai_cards" ADD CONSTRAINT "live_blocks_fun_chennai_cards_page_id_visits_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."visits"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_fun_chennai_cards" ADD CONSTRAINT "live_blocks_fun_chennai_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_fun_chennai"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_fun_chennai" ADD CONSTRAINT "live_blocks_fun_chennai_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_startup_chennai_images" ADD CONSTRAINT "live_blocks_startup_chennai_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_startup_chennai_images" ADD CONSTRAINT "live_blocks_startup_chennai_images_page_id_investments_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."investments"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_startup_chennai_images" ADD CONSTRAINT "live_blocks_startup_chennai_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_startup_chennai"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_startup_chennai" ADD CONSTRAINT "live_blocks_startup_chennai_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_chennai_investments" ADD CONSTRAINT "live_blocks_chennai_investments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_social_reel_slider_fallback_images" ADD CONSTRAINT "live_blocks_social_reel_slider_fallback_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_social_reel_slider_fallback_images" ADD CONSTRAINT "live_blocks_social_reel_slider_fallback_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_social_reel_slider"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_social_reel_slider" ADD CONSTRAINT "live_blocks_social_reel_slider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_became_a_volunteer" ADD CONSTRAINT "live_blocks_became_a_volunteer_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_became_a_volunteer" ADD CONSTRAINT "live_blocks_became_a_volunteer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_events_calendar" ADD CONSTRAINT "live_blocks_events_calendar_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_events_calendar" ADD CONSTRAINT "live_blocks_events_calendar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_hero_slider_block_slides" ADD CONSTRAINT "live_blocks_hero_slider_block_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_hero_slider_block_slides" ADD CONSTRAINT "live_blocks_hero_slider_block_slides_mobile_image_id_media_id_fk" FOREIGN KEY ("mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_hero_slider_block_slides" ADD CONSTRAINT "live_blocks_hero_slider_block_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_hero_slider_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_hero_slider_block" ADD CONSTRAINT "live_blocks_hero_slider_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_chezquizz_paragraphs" ADD CONSTRAINT "live_blocks_chezquizz_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_chezquizz"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_chezquizz" ADD CONSTRAINT "live_blocks_chezquizz_central_sketch_id_media_id_fk" FOREIGN KEY ("central_sketch_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_chezquizz" ADD CONSTRAINT "live_blocks_chezquizz_temple_sketch_id_media_id_fk" FOREIGN KEY ("temple_sketch_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_chezquizz" ADD CONSTRAINT "live_blocks_chezquizz_lighthouse_sketch_id_media_id_fk" FOREIGN KEY ("lighthouse_sketch_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_chezquizz" ADD CONSTRAINT "live_blocks_chezquizz_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_visitcategory_items" ADD CONSTRAINT "live_blocks_visitcategory_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_visitcategory_items" ADD CONSTRAINT "live_blocks_visitcategory_items_page_id_visits_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."visits"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_visitcategory_items" ADD CONSTRAINT "live_blocks_visitcategory_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_visitcategory"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_visitcategory" ADD CONSTRAINT "live_blocks_visitcategory_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_zig_zag_content_sections" ADD CONSTRAINT "live_blocks_zig_zag_content_sections_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_zig_zag_content_sections" ADD CONSTRAINT "live_blocks_zig_zag_content_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_zig_zag_content"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_zig_zag_content" ADD CONSTRAINT "live_blocks_zig_zag_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_volunteer_became_section" ADD CONSTRAINT "live_blocks_volunteer_became_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_main_page_banner" ADD CONSTRAINT "live_blocks_main_page_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_main_page_banner" ADD CONSTRAINT "live_blocks_main_page_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_intro_text_block" ADD CONSTRAINT "live_blocks_intro_text_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_infography_food_items" ADD CONSTRAINT "live_blocks_infography_food_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_infography_food_items" ADD CONSTRAINT "live_blocks_infography_food_items_page_id_visits_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."visits"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_infography_food_items" ADD CONSTRAINT "live_blocks_infography_food_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_infography"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_infography" ADD CONSTRAINT "live_blocks_infography_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_two_column_feature_block" ADD CONSTRAINT "live_blocks_two_column_feature_block_tech_image_id_media_id_fk" FOREIGN KEY ("tech_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_two_column_feature_block" ADD CONSTRAINT "live_blocks_two_column_feature_block_edu_image_id_media_id_fk" FOREIGN KEY ("edu_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_two_column_feature_block" ADD CONSTRAINT "live_blocks_two_column_feature_block_tech_link_page_id_pages_id_fk" FOREIGN KEY ("tech_link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_two_column_feature_block" ADD CONSTRAINT "live_blocks_two_column_feature_block_edu_link_page_id_pages_id_fk" FOREIGN KEY ("edu_link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_two_column_feature_block" ADD CONSTRAINT "live_blocks_two_column_feature_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_utilities_tabs" ADD CONSTRAINT "live_blocks_utilities_tabs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_utilities_tabs" ADD CONSTRAINT "live_blocks_utilities_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_utilities"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_utilities" ADD CONSTRAINT "live_blocks_utilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_content_zone_carousel_cards" ADD CONSTRAINT "live_blocks_content_zone_carousel_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_content_zone_carousel_cards" ADD CONSTRAINT "live_blocks_content_zone_carousel_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_content_zone_carousel"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_content_zone_carousel" ADD CONSTRAINT "live_blocks_content_zone_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_live_intror_section" ADD CONSTRAINT "live_blocks_live_intror_section_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_live_intror_section" ADD CONSTRAINT "live_blocks_live_intror_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_chennai_life_essentials_essentials" ADD CONSTRAINT "live_blocks_chennai_life_essentials_essentials_page_id_live_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."live"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_chennai_life_essentials_essentials" ADD CONSTRAINT "live_blocks_chennai_life_essentials_essentials_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_chennai_life_essentials_essentials" ADD CONSTRAINT "live_blocks_chennai_life_essentials_essentials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_chennai_life_essentials"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_chennai_life_essentials" ADD CONSTRAINT "live_blocks_chennai_life_essentials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_investment_category_list_items" ADD CONSTRAINT "live_blocks_investment_category_list_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_investment_category_list_items" ADD CONSTRAINT "live_blocks_investment_category_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_investment_category_list"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_investment_category_list" ADD CONSTRAINT "live_blocks_investment_category_list_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_investment_category_list" ADD CONSTRAINT "live_blocks_investment_category_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_text_hover_image_section_items" ADD CONSTRAINT "live_blocks_text_hover_image_section_items_page_id_work_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."work"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_text_hover_image_section_items" ADD CONSTRAINT "live_blocks_text_hover_image_section_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_text_hover_image_section_items" ADD CONSTRAINT "live_blocks_text_hover_image_section_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_text_hover_image_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_text_hover_image_section" ADD CONSTRAINT "live_blocks_text_hover_image_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_trending_chennai_slider" ADD CONSTRAINT "live_blocks_trending_chennai_slider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_second_section_first_column" ADD CONSTRAINT "live_blocks_second_section_first_column_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_second_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_second_section_second_column" ADD CONSTRAINT "live_blocks_second_section_second_column_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_second_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_second_section" ADD CONSTRAINT "live_blocks_second_section_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_second_section" ADD CONSTRAINT "live_blocks_second_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_cricket_score_block_points_table" ADD CONSTRAINT "live_blocks_cricket_score_block_points_table_team_logo_id_media_id_fk" FOREIGN KEY ("team_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_cricket_score_block_points_table" ADD CONSTRAINT "live_blocks_cricket_score_block_points_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_cricket_score_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_cricket_score_block" ADD CONSTRAINT "live_blocks_cricket_score_block_i_p_limage_id_media_id_fk" FOREIGN KEY ("i_p_limage_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_cricket_score_block" ADD CONSTRAINT "live_blocks_cricket_score_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_super_chennai_block_meta_items" ADD CONSTRAINT "live_blocks_conclave_super_chennai_block_meta_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_super_chennai_block_meta_items" ADD CONSTRAINT "live_blocks_conclave_super_chennai_block_meta_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_conclave_super_chennai_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_super_chennai_block" ADD CONSTRAINT "live_blocks_conclave_super_chennai_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_about_block_paragraphs" ADD CONSTRAINT "live_blocks_conclave_about_block_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_conclave_about_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_about_block" ADD CONSTRAINT "live_blocks_conclave_about_block_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_about_block" ADD CONSTRAINT "live_blocks_conclave_about_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_agenda_block_agenda_items_speakers" ADD CONSTRAINT "live_blocks_conclave_agenda_block_agenda_items_speakers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_conclave_agenda_block_agenda_items"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_agenda_block_agenda_items" ADD CONSTRAINT "live_blocks_conclave_agenda_block_agenda_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_conclave_agenda_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_agenda_block" ADD CONSTRAINT "live_blocks_conclave_agenda_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_speakers_block_speakers" ADD CONSTRAINT "live_blocks_conclave_speakers_block_speakers_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_speakers_block_speakers" ADD CONSTRAINT "live_blocks_conclave_speakers_block_speakers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_conclave_speakers_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_speakers_block" ADD CONSTRAINT "live_blocks_conclave_speakers_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_five_pillars_block_pillars_paragraphs" ADD CONSTRAINT "live_blocks_conclave_five_pillars_block_pillars_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_conclave_five_pillars_block_pillars"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_five_pillars_block_pillars" ADD CONSTRAINT "live_blocks_conclave_five_pillars_block_pillars_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_five_pillars_block_pillars" ADD CONSTRAINT "live_blocks_conclave_five_pillars_block_pillars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_conclave_five_pillars_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_five_pillars_block" ADD CONSTRAINT "live_blocks_conclave_five_pillars_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_cta_block" ADD CONSTRAINT "live_blocks_conclave_cta_block_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_cta_block" ADD CONSTRAINT "live_blocks_conclave_cta_block_logo_image_id_media_id_fk" FOREIGN KEY ("logo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_cta_block" ADD CONSTRAINT "live_blocks_conclave_cta_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_partners_block_partners" ADD CONSTRAINT "live_blocks_conclave_partners_block_partners_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_partners_block_partners" ADD CONSTRAINT "live_blocks_conclave_partners_block_partners_description_id_media_id_fk" FOREIGN KEY ("description_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_partners_block_partners" ADD CONSTRAINT "live_blocks_conclave_partners_block_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_conclave_partners_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_partners_block" ADD CONSTRAINT "live_blocks_conclave_partners_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_gallery_block_gallery_items" ADD CONSTRAINT "live_blocks_conclave_gallery_block_gallery_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_gallery_block_gallery_items" ADD CONSTRAINT "live_blocks_conclave_gallery_block_gallery_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_conclave_gallery_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_gallery_block" ADD CONSTRAINT "live_blocks_conclave_gallery_block_featured_event_image_id_media_id_fk" FOREIGN KEY ("featured_event_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_conclave_gallery_block" ADD CONSTRAINT "live_blocks_conclave_gallery_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_inner_page_hero_banner_block_breadcrumbs" ADD CONSTRAINT "live_blocks_inner_page_hero_banner_block_breadcrumbs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_inner_page_hero_banner_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_inner_page_hero_banner_block" ADD CONSTRAINT "live_blocks_inner_page_hero_banner_block_banner_image_id_media_id_fk" FOREIGN KEY ("banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_inner_page_hero_banner_block" ADD CONSTRAINT "live_blocks_inner_page_hero_banner_block_mobile_banner_image_id_media_id_fk" FOREIGN KEY ("mobile_banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_inner_page_hero_banner_block" ADD CONSTRAINT "live_blocks_inner_page_hero_banner_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_faq_section_block_faq_list" ADD CONSTRAINT "live_blocks_faq_section_block_faq_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_faq_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_faq_section_block" ADD CONSTRAINT "live_blocks_faq_section_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_about_intro_block_paragraphs" ADD CONSTRAINT "live_blocks_about_intro_block_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_about_intro_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_about_intro_block" ADD CONSTRAINT "live_blocks_about_intro_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_about_welcome_super_chennai_block_new" ADD CONSTRAINT "live_blocks_about_welcome_super_chennai_block_new_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_about_welcome_super_chennai_block_new" ADD CONSTRAINT "live_blocks_about_welcome_super_chennai_block_new_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_vision_mission_block" ADD CONSTRAINT "live_blocks_vision_mission_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_about_foundations_block" ADD CONSTRAINT "live_blocks_about_foundations_block_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_about_foundations_block" ADD CONSTRAINT "live_blocks_about_foundations_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_about_namma_chennai_block" ADD CONSTRAINT "live_blocks_about_namma_chennai_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_about_why_chennai_block" ADD CONSTRAINT "live_blocks_about_why_chennai_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_invest_page_border_section" ADD CONSTRAINT "live_blocks_invest_page_border_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_invest_page_tab_block" ADD CONSTRAINT "live_blocks_invest_page_tab_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_invest_page_slider_block" ADD CONSTRAINT "live_blocks_invest_page_slider_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_innovate_page_slider_block" ADD CONSTRAINT "live_blocks_innovate_page_slider_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_innovate_info_section_block" ADD CONSTRAINT "live_blocks_innovate_info_section_block_main_image_id_media_id_fk" FOREIGN KEY ("main_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_innovate_info_section_block" ADD CONSTRAINT "live_blocks_innovate_info_section_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_imagewith_content" ADD CONSTRAINT "live_blocks_imagewith_content_main_image_id_media_id_fk" FOREIGN KEY ("main_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_imagewith_content" ADD CONSTRAINT "live_blocks_imagewith_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_image_without_content_block" ADD CONSTRAINT "live_blocks_image_without_content_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_table_section_block" ADD CONSTRAINT "live_blocks_table_section_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_inner_page_slider_block" ADD CONSTRAINT "live_blocks_inner_page_slider_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_gallery_slider_with_popup_block" ADD CONSTRAINT "live_blocks_gallery_slider_with_popup_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_benefit_sections_block" ADD CONSTRAINT "live_blocks_benefit_sections_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_intro_pink_text_with_content_block" ADD CONSTRAINT "live_blocks_intro_pink_text_with_content_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_work_network_section_block" ADD CONSTRAINT "live_blocks_work_network_section_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_health_care_hospitals_block" ADD CONSTRAINT "live_blocks_health_care_hospitals_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_restaurants_block_sections_points_locations" ADD CONSTRAINT "live_blocks_restaurants_block_sections_points_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_restaurants_block_sections_points"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_restaurants_block_sections_points" ADD CONSTRAINT "live_blocks_restaurants_block_sections_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_restaurants_block_sections"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_restaurants_block_sections" ADD CONSTRAINT "live_blocks_restaurants_block_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_restaurants_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_restaurants_block" ADD CONSTRAINT "live_blocks_restaurants_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_modal_form_popup_block" ADD CONSTRAINT "live_blocks_modal_form_popup_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_image_title_block" ADD CONSTRAINT "live_blocks_image_title_block_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_image_title_block" ADD CONSTRAINT "live_blocks_image_title_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_info_section_block_points" ADD CONSTRAINT "live_blocks_info_section_block_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_info_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_info_section_block" ADD CONSTRAINT "live_blocks_info_section_block_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_info_section_block" ADD CONSTRAINT "live_blocks_info_section_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_table_block_headers" ADD CONSTRAINT "live_blocks_table_block_headers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_table_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_table_block_rows_cells" ADD CONSTRAINT "live_blocks_table_block_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_table_block_rows"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_table_block_rows" ADD CONSTRAINT "live_blocks_table_block_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_table_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_table_block" ADD CONSTRAINT "live_blocks_table_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_category_block_items_locations" ADD CONSTRAINT "live_blocks_category_block_items_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_category_block_items"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_category_block_items" ADD CONSTRAINT "live_blocks_category_block_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_category_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_category_block" ADD CONSTRAINT "live_blocks_category_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_llp_block_main_tabs_regions" ADD CONSTRAINT "live_blocks_llp_block_main_tabs_regions_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_llp_block_main_tabs_regions" ADD CONSTRAINT "live_blocks_llp_block_main_tabs_regions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_llp_block_main_tabs"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_llp_block_main_tabs" ADD CONSTRAINT "live_blocks_llp_block_main_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_llp_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_llp_block" ADD CONSTRAINT "live_blocks_llp_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_manifesto_section_block_slider_images" ADD CONSTRAINT "live_blocks_manifesto_section_block_slider_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_manifesto_section_block_slider_images" ADD CONSTRAINT "live_blocks_manifesto_section_block_slider_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_manifesto_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_manifesto_section_block" ADD CONSTRAINT "live_blocks_manifesto_section_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_metro_madras_block_paragraphs" ADD CONSTRAINT "live_blocks_metro_madras_block_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_metro_madras_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_metro_madras_block_features" ADD CONSTRAINT "live_blocks_metro_madras_block_features_custom_icon_id_media_id_fk" FOREIGN KEY ("custom_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_metro_madras_block_features" ADD CONSTRAINT "live_blocks_metro_madras_block_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_metro_madras_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_metro_madras_block" ADD CONSTRAINT "live_blocks_metro_madras_block_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_metro_madras_block" ADD CONSTRAINT "live_blocks_metro_madras_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_metro_the_details_block_details" ADD CONSTRAINT "live_blocks_metro_the_details_block_details_custom_icon_id_media_id_fk" FOREIGN KEY ("custom_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_metro_the_details_block_details" ADD CONSTRAINT "live_blocks_metro_the_details_block_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_metro_the_details_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_metro_the_details_block" ADD CONSTRAINT "live_blocks_metro_the_details_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_metro_experience_block_highlights" ADD CONSTRAINT "live_blocks_metro_experience_block_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_metro_experience_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_metro_experience_block" ADD CONSTRAINT "live_blocks_metro_experience_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_metro_guidelines_block_guidelines" ADD CONSTRAINT "live_blocks_metro_guidelines_block_guidelines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_metro_guidelines_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_metro_guidelines_block" ADD CONSTRAINT "live_blocks_metro_guidelines_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_metro_registration_block" ADD CONSTRAINT "live_blocks_metro_registration_block_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_metro_registration_block" ADD CONSTRAINT "live_blocks_metro_registration_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_kite_festival_about" ADD CONSTRAINT "live_blocks_kite_festival_about_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_kite_festival_about" ADD CONSTRAINT "live_blocks_kite_festival_about_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_kite_festival_highlights_highlights_list" ADD CONSTRAINT "live_blocks_kite_festival_highlights_highlights_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_kite_festival_highlights"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_kite_festival_highlights" ADD CONSTRAINT "live_blocks_kite_festival_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_namma_stories_videos_blockssss" ADD CONSTRAINT "live_blocks_namma_stories_videos_blockssss_winner_thumbnail_id_media_id_fk" FOREIGN KEY ("winner_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_namma_stories_videos_blockssss" ADD CONSTRAINT "live_blocks_namma_stories_videos_blockssss_runner_up1_thumbnail_id_media_id_fk" FOREIGN KEY ("runner_up1_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_namma_stories_videos_blockssss" ADD CONSTRAINT "live_blocks_namma_stories_videos_blockssss_runner_up2_thumbnail_id_media_id_fk" FOREIGN KEY ("runner_up2_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_namma_stories_videos_blockssss" ADD CONSTRAINT "live_blocks_namma_stories_videos_blockssss_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_namma_stories_news_article_section" ADD CONSTRAINT "live_blocks_namma_stories_news_article_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_event_closed_notice_block" ADD CONSTRAINT "live_blocks_event_closed_notice_block_bg_decoration_image_id_media_id_fk" FOREIGN KEY ("bg_decoration_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_event_closed_notice_block" ADD CONSTRAINT "live_blocks_event_closed_notice_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_car_rally_block" ADD CONSTRAINT "live_blocks_car_rally_block_banner_image_id_media_id_fk" FOREIGN KEY ("banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_car_rally_block" ADD CONSTRAINT "live_blocks_car_rally_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_namma_stories_gen_z_stage_block" ADD CONSTRAINT "live_blocks_namma_stories_gen_z_stage_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_why_join_super_chennai_block" ADD CONSTRAINT "live_blocks_why_join_super_chennai_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_how_to_join_timeline_block" ADD CONSTRAINT "live_blocks_how_to_join_timeline_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_contact_sales_form_block" ADD CONSTRAINT "live_blocks_contact_sales_form_block_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_contact_sales_form_block" ADD CONSTRAINT "live_blocks_contact_sales_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_super_chennai_quiz_block" ADD CONSTRAINT "live_blocks_super_chennai_quiz_block_banner_image_id_media_id_fk" FOREIGN KEY ("banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_super_chennai_quiz_block" ADD CONSTRAINT "live_blocks_super_chennai_quiz_block_powered_by_logo_id_media_id_fk" FOREIGN KEY ("powered_by_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_super_chennai_quiz_block" ADD CONSTRAINT "live_blocks_super_chennai_quiz_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_media_highlights_gallery_block" ADD CONSTRAINT "live_blocks_media_highlights_gallery_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_a_i_art_challenge_block" ADD CONSTRAINT "live_blocks_a_i_art_challenge_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_arratai_content" ADD CONSTRAINT "live_blocks_arratai_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_global_search_filters_options" ADD CONSTRAINT "live_blocks_global_search_filters_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_global_search_filters"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_global_search_filters" ADD CONSTRAINT "live_blocks_global_search_filters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_global_search"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_global_search" ADD CONSTRAINT "live_blocks_global_search_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_popup_banner" ADD CONSTRAINT "live_blocks_popup_banner_popup_image_id_media_id_fk" FOREIGN KEY ("popup_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_popup_banner" ADD CONSTRAINT "live_blocks_popup_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_form_popup" ADD CONSTRAINT "live_blocks_form_popup_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_lets_talk_chennai_block" ADD CONSTRAINT "live_blocks_lets_talk_chennai_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_blocks_become_a_volunteer_block" ADD CONSTRAINT "live_blocks_become_a_volunteer_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_version_hero_links_link_content" ADD CONSTRAINT "_live_v_version_hero_links_link_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_version_hero_links"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_version_hero_links_link_gallery" ADD CONSTRAINT "_live_v_version_hero_links_link_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_version_hero_links_link_gallery" ADD CONSTRAINT "_live_v_version_hero_links_link_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_version_hero_links"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_version_hero_links" ADD CONSTRAINT "_live_v_version_hero_links_link_content_image_id_media_id_fk" FOREIGN KEY ("link_content_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_version_hero_links" ADD CONSTRAINT "_live_v_version_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_explore_cards" ADD CONSTRAINT "_live_v_blocks_explore_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_explore_cards" ADD CONSTRAINT "_live_v_blocks_explore_cards_page_id_visits_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."visits"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_explore_cards" ADD CONSTRAINT "_live_v_blocks_explore_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_explore"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_explore" ADD CONSTRAINT "_live_v_blocks_explore_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_fun_chennai_cards" ADD CONSTRAINT "_live_v_blocks_fun_chennai_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_fun_chennai_cards" ADD CONSTRAINT "_live_v_blocks_fun_chennai_cards_page_id_visits_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."visits"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_fun_chennai_cards" ADD CONSTRAINT "_live_v_blocks_fun_chennai_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_fun_chennai"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_fun_chennai" ADD CONSTRAINT "_live_v_blocks_fun_chennai_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_startup_chennai_images" ADD CONSTRAINT "_live_v_blocks_startup_chennai_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_startup_chennai_images" ADD CONSTRAINT "_live_v_blocks_startup_chennai_images_page_id_investments_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."investments"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_startup_chennai_images" ADD CONSTRAINT "_live_v_blocks_startup_chennai_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_startup_chennai"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_startup_chennai" ADD CONSTRAINT "_live_v_blocks_startup_chennai_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_chennai_investments" ADD CONSTRAINT "_live_v_blocks_chennai_investments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_social_reel_slider_fallback_images" ADD CONSTRAINT "_live_v_blocks_social_reel_slider_fallback_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_social_reel_slider_fallback_images" ADD CONSTRAINT "_live_v_blocks_social_reel_slider_fallback_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_social_reel_slider"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_social_reel_slider" ADD CONSTRAINT "_live_v_blocks_social_reel_slider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_became_a_volunteer" ADD CONSTRAINT "_live_v_blocks_became_a_volunteer_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_became_a_volunteer" ADD CONSTRAINT "_live_v_blocks_became_a_volunteer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_events_calendar" ADD CONSTRAINT "_live_v_blocks_events_calendar_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_events_calendar" ADD CONSTRAINT "_live_v_blocks_events_calendar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_hero_slider_block_slides" ADD CONSTRAINT "_live_v_blocks_hero_slider_block_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_hero_slider_block_slides" ADD CONSTRAINT "_live_v_blocks_hero_slider_block_slides_mobile_image_id_media_id_fk" FOREIGN KEY ("mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_hero_slider_block_slides" ADD CONSTRAINT "_live_v_blocks_hero_slider_block_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_hero_slider_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_hero_slider_block" ADD CONSTRAINT "_live_v_blocks_hero_slider_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_chezquizz_paragraphs" ADD CONSTRAINT "_live_v_blocks_chezquizz_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_chezquizz"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_chezquizz" ADD CONSTRAINT "_live_v_blocks_chezquizz_central_sketch_id_media_id_fk" FOREIGN KEY ("central_sketch_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_chezquizz" ADD CONSTRAINT "_live_v_blocks_chezquizz_temple_sketch_id_media_id_fk" FOREIGN KEY ("temple_sketch_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_chezquizz" ADD CONSTRAINT "_live_v_blocks_chezquizz_lighthouse_sketch_id_media_id_fk" FOREIGN KEY ("lighthouse_sketch_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_chezquizz" ADD CONSTRAINT "_live_v_blocks_chezquizz_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_visitcategory_items" ADD CONSTRAINT "_live_v_blocks_visitcategory_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_visitcategory_items" ADD CONSTRAINT "_live_v_blocks_visitcategory_items_page_id_visits_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."visits"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_visitcategory_items" ADD CONSTRAINT "_live_v_blocks_visitcategory_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_visitcategory"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_visitcategory" ADD CONSTRAINT "_live_v_blocks_visitcategory_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_zig_zag_content_sections" ADD CONSTRAINT "_live_v_blocks_zig_zag_content_sections_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_zig_zag_content_sections" ADD CONSTRAINT "_live_v_blocks_zig_zag_content_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_zig_zag_content"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_zig_zag_content" ADD CONSTRAINT "_live_v_blocks_zig_zag_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_volunteer_became_section" ADD CONSTRAINT "_live_v_blocks_volunteer_became_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_main_page_banner" ADD CONSTRAINT "_live_v_blocks_main_page_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_main_page_banner" ADD CONSTRAINT "_live_v_blocks_main_page_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_intro_text_block" ADD CONSTRAINT "_live_v_blocks_intro_text_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_infography_food_items" ADD CONSTRAINT "_live_v_blocks_infography_food_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_infography_food_items" ADD CONSTRAINT "_live_v_blocks_infography_food_items_page_id_visits_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."visits"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_infography_food_items" ADD CONSTRAINT "_live_v_blocks_infography_food_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_infography"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_infography" ADD CONSTRAINT "_live_v_blocks_infography_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_two_column_feature_block" ADD CONSTRAINT "_live_v_blocks_two_column_feature_block_tech_image_id_media_id_fk" FOREIGN KEY ("tech_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_two_column_feature_block" ADD CONSTRAINT "_live_v_blocks_two_column_feature_block_edu_image_id_media_id_fk" FOREIGN KEY ("edu_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_two_column_feature_block" ADD CONSTRAINT "_live_v_blocks_two_column_feature_block_tech_link_page_id_pages_id_fk" FOREIGN KEY ("tech_link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_two_column_feature_block" ADD CONSTRAINT "_live_v_blocks_two_column_feature_block_edu_link_page_id_pages_id_fk" FOREIGN KEY ("edu_link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_two_column_feature_block" ADD CONSTRAINT "_live_v_blocks_two_column_feature_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_utilities_tabs" ADD CONSTRAINT "_live_v_blocks_utilities_tabs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_utilities_tabs" ADD CONSTRAINT "_live_v_blocks_utilities_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_utilities"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_utilities" ADD CONSTRAINT "_live_v_blocks_utilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_content_zone_carousel_cards" ADD CONSTRAINT "_live_v_blocks_content_zone_carousel_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_content_zone_carousel_cards" ADD CONSTRAINT "_live_v_blocks_content_zone_carousel_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_content_zone_carousel"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_content_zone_carousel" ADD CONSTRAINT "_live_v_blocks_content_zone_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_live_intror_section" ADD CONSTRAINT "_live_v_blocks_live_intror_section_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_live_intror_section" ADD CONSTRAINT "_live_v_blocks_live_intror_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_chennai_life_essentials_essentials" ADD CONSTRAINT "_live_v_blocks_chennai_life_essentials_essentials_page_id_live_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."live"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_chennai_life_essentials_essentials" ADD CONSTRAINT "_live_v_blocks_chennai_life_essentials_essentials_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_chennai_life_essentials_essentials" ADD CONSTRAINT "_live_v_blocks_chennai_life_essentials_essentials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_chennai_life_essentials"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_chennai_life_essentials" ADD CONSTRAINT "_live_v_blocks_chennai_life_essentials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_investment_category_list_items" ADD CONSTRAINT "_live_v_blocks_investment_category_list_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_investment_category_list_items" ADD CONSTRAINT "_live_v_blocks_investment_category_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_investment_category_list"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_investment_category_list" ADD CONSTRAINT "_live_v_blocks_investment_category_list_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_investment_category_list" ADD CONSTRAINT "_live_v_blocks_investment_category_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_text_hover_image_section_items" ADD CONSTRAINT "_live_v_blocks_text_hover_image_section_items_page_id_work_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."work"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_text_hover_image_section_items" ADD CONSTRAINT "_live_v_blocks_text_hover_image_section_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_text_hover_image_section_items" ADD CONSTRAINT "_live_v_blocks_text_hover_image_section_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_text_hover_image_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_text_hover_image_section" ADD CONSTRAINT "_live_v_blocks_text_hover_image_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_trending_chennai_slider" ADD CONSTRAINT "_live_v_blocks_trending_chennai_slider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_second_section_first_column" ADD CONSTRAINT "_live_v_blocks_second_section_first_column_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_second_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_second_section_second_column" ADD CONSTRAINT "_live_v_blocks_second_section_second_column_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_second_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_second_section" ADD CONSTRAINT "_live_v_blocks_second_section_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_second_section" ADD CONSTRAINT "_live_v_blocks_second_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_cricket_score_block_points_table" ADD CONSTRAINT "_live_v_blocks_cricket_score_block_points_table_team_logo_id_media_id_fk" FOREIGN KEY ("team_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_cricket_score_block_points_table" ADD CONSTRAINT "_live_v_blocks_cricket_score_block_points_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_cricket_score_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_cricket_score_block" ADD CONSTRAINT "_live_v_blocks_cricket_score_block_i_p_limage_id_media_id_fk" FOREIGN KEY ("i_p_limage_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_cricket_score_block" ADD CONSTRAINT "_live_v_blocks_cricket_score_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_super_chennai_block_meta_items" ADD CONSTRAINT "_live_v_blocks_conclave_super_chennai_block_meta_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_super_chennai_block_meta_items" ADD CONSTRAINT "_live_v_blocks_conclave_super_chennai_block_meta_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_conclave_super_chennai_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_super_chennai_block" ADD CONSTRAINT "_live_v_blocks_conclave_super_chennai_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_about_block_paragraphs" ADD CONSTRAINT "_live_v_blocks_conclave_about_block_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_conclave_about_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_about_block" ADD CONSTRAINT "_live_v_blocks_conclave_about_block_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_about_block" ADD CONSTRAINT "_live_v_blocks_conclave_about_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_agenda_block_agenda_items_speakers" ADD CONSTRAINT "_live_v_blocks_conclave_agenda_block_agenda_items_speakers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_conclave_agenda_block_agenda_items"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_agenda_block_agenda_items" ADD CONSTRAINT "_live_v_blocks_conclave_agenda_block_agenda_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_conclave_agenda_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_agenda_block" ADD CONSTRAINT "_live_v_blocks_conclave_agenda_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_speakers_block_speakers" ADD CONSTRAINT "_live_v_blocks_conclave_speakers_block_speakers_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_speakers_block_speakers" ADD CONSTRAINT "_live_v_blocks_conclave_speakers_block_speakers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_conclave_speakers_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_speakers_block" ADD CONSTRAINT "_live_v_blocks_conclave_speakers_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_five_pillars_block_pillars_paragraphs" ADD CONSTRAINT "_live_v_blocks_conclave_five_pillars_block_pillars_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_conclave_five_pillars_block_pillars"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_five_pillars_block_pillars" ADD CONSTRAINT "_live_v_blocks_conclave_five_pillars_block_pillars_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_five_pillars_block_pillars" ADD CONSTRAINT "_live_v_blocks_conclave_five_pillars_block_pillars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_conclave_five_pillars_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_five_pillars_block" ADD CONSTRAINT "_live_v_blocks_conclave_five_pillars_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_cta_block" ADD CONSTRAINT "_live_v_blocks_conclave_cta_block_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_cta_block" ADD CONSTRAINT "_live_v_blocks_conclave_cta_block_logo_image_id_media_id_fk" FOREIGN KEY ("logo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_cta_block" ADD CONSTRAINT "_live_v_blocks_conclave_cta_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_partners_block_partners" ADD CONSTRAINT "_live_v_blocks_conclave_partners_block_partners_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_partners_block_partners" ADD CONSTRAINT "_live_v_blocks_conclave_partners_block_partners_description_id_media_id_fk" FOREIGN KEY ("description_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_partners_block_partners" ADD CONSTRAINT "_live_v_blocks_conclave_partners_block_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_conclave_partners_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_partners_block" ADD CONSTRAINT "_live_v_blocks_conclave_partners_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_gallery_block_gallery_items" ADD CONSTRAINT "_live_v_blocks_conclave_gallery_block_gallery_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_gallery_block_gallery_items" ADD CONSTRAINT "_live_v_blocks_conclave_gallery_block_gallery_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_conclave_gallery_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_gallery_block" ADD CONSTRAINT "_live_v_blocks_conclave_gallery_block_featured_event_image_id_media_id_fk" FOREIGN KEY ("featured_event_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_conclave_gallery_block" ADD CONSTRAINT "_live_v_blocks_conclave_gallery_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_inner_page_hero_banner_block_breadcrumbs" ADD CONSTRAINT "_live_v_blocks_inner_page_hero_banner_block_breadcrumbs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_inner_page_hero_banner_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_inner_page_hero_banner_block" ADD CONSTRAINT "_live_v_blocks_inner_page_hero_banner_block_banner_image_id_media_id_fk" FOREIGN KEY ("banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_inner_page_hero_banner_block" ADD CONSTRAINT "_live_v_blocks_inner_page_hero_banner_block_mobile_banner_image_id_media_id_fk" FOREIGN KEY ("mobile_banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_inner_page_hero_banner_block" ADD CONSTRAINT "_live_v_blocks_inner_page_hero_banner_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_faq_section_block_faq_list" ADD CONSTRAINT "_live_v_blocks_faq_section_block_faq_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_faq_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_faq_section_block" ADD CONSTRAINT "_live_v_blocks_faq_section_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_about_intro_block_paragraphs" ADD CONSTRAINT "_live_v_blocks_about_intro_block_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_about_intro_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_about_intro_block" ADD CONSTRAINT "_live_v_blocks_about_intro_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_about_welcome_super_chennai_block_new" ADD CONSTRAINT "_live_v_blocks_about_welcome_super_chennai_block_new_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_about_welcome_super_chennai_block_new" ADD CONSTRAINT "_live_v_blocks_about_welcome_super_chennai_block_new_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_vision_mission_block" ADD CONSTRAINT "_live_v_blocks_vision_mission_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_about_foundations_block" ADD CONSTRAINT "_live_v_blocks_about_foundations_block_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_about_foundations_block" ADD CONSTRAINT "_live_v_blocks_about_foundations_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_about_namma_chennai_block" ADD CONSTRAINT "_live_v_blocks_about_namma_chennai_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_about_why_chennai_block" ADD CONSTRAINT "_live_v_blocks_about_why_chennai_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_invest_page_border_section" ADD CONSTRAINT "_live_v_blocks_invest_page_border_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_invest_page_tab_block" ADD CONSTRAINT "_live_v_blocks_invest_page_tab_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_invest_page_slider_block" ADD CONSTRAINT "_live_v_blocks_invest_page_slider_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_innovate_page_slider_block" ADD CONSTRAINT "_live_v_blocks_innovate_page_slider_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_innovate_info_section_block" ADD CONSTRAINT "_live_v_blocks_innovate_info_section_block_main_image_id_media_id_fk" FOREIGN KEY ("main_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_innovate_info_section_block" ADD CONSTRAINT "_live_v_blocks_innovate_info_section_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_imagewith_content" ADD CONSTRAINT "_live_v_blocks_imagewith_content_main_image_id_media_id_fk" FOREIGN KEY ("main_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_imagewith_content" ADD CONSTRAINT "_live_v_blocks_imagewith_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_image_without_content_block" ADD CONSTRAINT "_live_v_blocks_image_without_content_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_table_section_block" ADD CONSTRAINT "_live_v_blocks_table_section_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_inner_page_slider_block" ADD CONSTRAINT "_live_v_blocks_inner_page_slider_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_gallery_slider_with_popup_block" ADD CONSTRAINT "_live_v_blocks_gallery_slider_with_popup_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_benefit_sections_block" ADD CONSTRAINT "_live_v_blocks_benefit_sections_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_intro_pink_text_with_content_block" ADD CONSTRAINT "_live_v_blocks_intro_pink_text_with_content_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_work_network_section_block" ADD CONSTRAINT "_live_v_blocks_work_network_section_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_health_care_hospitals_block" ADD CONSTRAINT "_live_v_blocks_health_care_hospitals_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_restaurants_block_sections_points_locations" ADD CONSTRAINT "_live_v_blocks_restaurants_block_sections_points_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_restaurants_block_sections_points"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_restaurants_block_sections_points" ADD CONSTRAINT "_live_v_blocks_restaurants_block_sections_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_restaurants_block_sections"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_restaurants_block_sections" ADD CONSTRAINT "_live_v_blocks_restaurants_block_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_restaurants_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_restaurants_block" ADD CONSTRAINT "_live_v_blocks_restaurants_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_modal_form_popup_block" ADD CONSTRAINT "_live_v_blocks_modal_form_popup_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_image_title_block" ADD CONSTRAINT "_live_v_blocks_image_title_block_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_image_title_block" ADD CONSTRAINT "_live_v_blocks_image_title_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_info_section_block_points" ADD CONSTRAINT "_live_v_blocks_info_section_block_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_info_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_info_section_block" ADD CONSTRAINT "_live_v_blocks_info_section_block_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_info_section_block" ADD CONSTRAINT "_live_v_blocks_info_section_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_table_block_headers" ADD CONSTRAINT "_live_v_blocks_table_block_headers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_table_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_table_block_rows_cells" ADD CONSTRAINT "_live_v_blocks_table_block_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_table_block_rows"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_table_block_rows" ADD CONSTRAINT "_live_v_blocks_table_block_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_table_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_table_block" ADD CONSTRAINT "_live_v_blocks_table_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_category_block_items_locations" ADD CONSTRAINT "_live_v_blocks_category_block_items_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_category_block_items"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_category_block_items" ADD CONSTRAINT "_live_v_blocks_category_block_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_category_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_category_block" ADD CONSTRAINT "_live_v_blocks_category_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_llp_block_main_tabs_regions" ADD CONSTRAINT "_live_v_blocks_llp_block_main_tabs_regions_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_llp_block_main_tabs_regions" ADD CONSTRAINT "_live_v_blocks_llp_block_main_tabs_regions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_llp_block_main_tabs"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_llp_block_main_tabs" ADD CONSTRAINT "_live_v_blocks_llp_block_main_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_llp_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_llp_block" ADD CONSTRAINT "_live_v_blocks_llp_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_manifesto_section_block_slider_images" ADD CONSTRAINT "_live_v_blocks_manifesto_section_block_slider_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_manifesto_section_block_slider_images" ADD CONSTRAINT "_live_v_blocks_manifesto_section_block_slider_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_manifesto_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_manifesto_section_block" ADD CONSTRAINT "_live_v_blocks_manifesto_section_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_metro_madras_block_paragraphs" ADD CONSTRAINT "_live_v_blocks_metro_madras_block_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_metro_madras_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_metro_madras_block_features" ADD CONSTRAINT "_live_v_blocks_metro_madras_block_features_custom_icon_id_media_id_fk" FOREIGN KEY ("custom_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_metro_madras_block_features" ADD CONSTRAINT "_live_v_blocks_metro_madras_block_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_metro_madras_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_metro_madras_block" ADD CONSTRAINT "_live_v_blocks_metro_madras_block_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_metro_madras_block" ADD CONSTRAINT "_live_v_blocks_metro_madras_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_metro_the_details_block_details" ADD CONSTRAINT "_live_v_blocks_metro_the_details_block_details_custom_icon_id_media_id_fk" FOREIGN KEY ("custom_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_metro_the_details_block_details" ADD CONSTRAINT "_live_v_blocks_metro_the_details_block_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_metro_the_details_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_metro_the_details_block" ADD CONSTRAINT "_live_v_blocks_metro_the_details_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_metro_experience_block_highlights" ADD CONSTRAINT "_live_v_blocks_metro_experience_block_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_metro_experience_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_metro_experience_block" ADD CONSTRAINT "_live_v_blocks_metro_experience_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_metro_guidelines_block_guidelines" ADD CONSTRAINT "_live_v_blocks_metro_guidelines_block_guidelines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_metro_guidelines_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_metro_guidelines_block" ADD CONSTRAINT "_live_v_blocks_metro_guidelines_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_metro_registration_block" ADD CONSTRAINT "_live_v_blocks_metro_registration_block_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_metro_registration_block" ADD CONSTRAINT "_live_v_blocks_metro_registration_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_kite_festival_about" ADD CONSTRAINT "_live_v_blocks_kite_festival_about_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_kite_festival_about" ADD CONSTRAINT "_live_v_blocks_kite_festival_about_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_kite_festival_highlights_highlights_list" ADD CONSTRAINT "_live_v_blocks_kite_festival_highlights_highlights_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_kite_festival_highlights"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_kite_festival_highlights" ADD CONSTRAINT "_live_v_blocks_kite_festival_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_namma_stories_videos_blockssss" ADD CONSTRAINT "_live_v_blocks_namma_stories_videos_blockssss_winner_thumbnail_id_media_id_fk" FOREIGN KEY ("winner_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_namma_stories_videos_blockssss" ADD CONSTRAINT "_live_v_blocks_namma_stories_videos_blockssss_runner_up1_thumbnail_id_media_id_fk" FOREIGN KEY ("runner_up1_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_namma_stories_videos_blockssss" ADD CONSTRAINT "_live_v_blocks_namma_stories_videos_blockssss_runner_up2_thumbnail_id_media_id_fk" FOREIGN KEY ("runner_up2_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_namma_stories_videos_blockssss" ADD CONSTRAINT "_live_v_blocks_namma_stories_videos_blockssss_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_namma_stories_news_article_section" ADD CONSTRAINT "_live_v_blocks_namma_stories_news_article_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_event_closed_notice_block" ADD CONSTRAINT "_live_v_blocks_event_closed_notice_block_bg_decoration_image_id_media_id_fk" FOREIGN KEY ("bg_decoration_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_event_closed_notice_block" ADD CONSTRAINT "_live_v_blocks_event_closed_notice_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_car_rally_block" ADD CONSTRAINT "_live_v_blocks_car_rally_block_banner_image_id_media_id_fk" FOREIGN KEY ("banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_car_rally_block" ADD CONSTRAINT "_live_v_blocks_car_rally_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_namma_stories_gen_z_stage_block" ADD CONSTRAINT "_live_v_blocks_namma_stories_gen_z_stage_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_why_join_super_chennai_block" ADD CONSTRAINT "_live_v_blocks_why_join_super_chennai_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_how_to_join_timeline_block" ADD CONSTRAINT "_live_v_blocks_how_to_join_timeline_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_contact_sales_form_block" ADD CONSTRAINT "_live_v_blocks_contact_sales_form_block_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_contact_sales_form_block" ADD CONSTRAINT "_live_v_blocks_contact_sales_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_super_chennai_quiz_block" ADD CONSTRAINT "_live_v_blocks_super_chennai_quiz_block_banner_image_id_media_id_fk" FOREIGN KEY ("banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_super_chennai_quiz_block" ADD CONSTRAINT "_live_v_blocks_super_chennai_quiz_block_powered_by_logo_id_media_id_fk" FOREIGN KEY ("powered_by_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_super_chennai_quiz_block" ADD CONSTRAINT "_live_v_blocks_super_chennai_quiz_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_media_highlights_gallery_block" ADD CONSTRAINT "_live_v_blocks_media_highlights_gallery_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_a_i_art_challenge_block" ADD CONSTRAINT "_live_v_blocks_a_i_art_challenge_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_arratai_content" ADD CONSTRAINT "_live_v_blocks_arratai_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_global_search_filters_options" ADD CONSTRAINT "_live_v_blocks_global_search_filters_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_global_search_filters"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_global_search_filters" ADD CONSTRAINT "_live_v_blocks_global_search_filters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_global_search"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_global_search" ADD CONSTRAINT "_live_v_blocks_global_search_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_popup_banner" ADD CONSTRAINT "_live_v_blocks_popup_banner_popup_image_id_media_id_fk" FOREIGN KEY ("popup_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_popup_banner" ADD CONSTRAINT "_live_v_blocks_popup_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_form_popup" ADD CONSTRAINT "_live_v_blocks_form_popup_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_lets_talk_chennai_block" ADD CONSTRAINT "_live_v_blocks_lets_talk_chennai_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_blocks_become_a_volunteer_block" ADD CONSTRAINT "_live_v_blocks_become_a_volunteer_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  CREATE INDEX IF NOT EXISTS "pages_blocks_restaurants_block_sections_points_locations_order_idx" ON "pages_blocks_restaurants_block_sections_points_locations" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_restaurants_block_sections_points_locations_parent_id_idx" ON "pages_blocks_restaurants_block_sections_points_locations" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_restaurants_block_sections_points_order_idx" ON "pages_blocks_restaurants_block_sections_points" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_restaurants_block_sections_points_parent_id_idx" ON "pages_blocks_restaurants_block_sections_points" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_restaurants_block_sections_order_idx" ON "pages_blocks_restaurants_block_sections" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_restaurants_block_sections_parent_id_idx" ON "pages_blocks_restaurants_block_sections" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_restaurants_block_order_idx" ON "pages_blocks_restaurants_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_restaurants_block_parent_id_idx" ON "pages_blocks_restaurants_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_restaurants_block_path_idx" ON "pages_blocks_restaurants_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "pages_blocks_modal_form_popup_block_order_idx" ON "pages_blocks_modal_form_popup_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_modal_form_popup_block_parent_id_idx" ON "pages_blocks_modal_form_popup_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_modal_form_popup_block_path_idx" ON "pages_blocks_modal_form_popup_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "visit_detail_items_order_idx" ON "visit_detail_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "visit_detail_items_parent_id_idx" ON "visit_detail_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "visit_detail_items_image_idx" ON "visit_detail_items" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "visit_detail_sections_order_idx" ON "visit_detail_sections" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "visit_detail_sections_parent_id_idx" ON "visit_detail_sections" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "visit_detail_sections_path_idx" ON "visit_detail_sections" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "vol_alt_slides_order_idx" ON "vol_alt_slides" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "vol_alt_slides_parent_id_idx" ON "vol_alt_slides" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "vol_alt_slides_image_idx" ON "vol_alt_slides" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "vol_alt_block_order_idx" ON "vol_alt_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "vol_alt_block_parent_id_idx" ON "vol_alt_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "vol_alt_block_path_idx" ON "vol_alt_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "inv_r3_items_order_idx" ON "inv_r3_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "inv_r3_items_parent_id_idx" ON "inv_r3_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "inv_r3_items_image_idx" ON "inv_r3_items" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "inv_r3_sec_order_idx" ON "inv_r3_sec" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "inv_r3_sec_parent_id_idx" ON "inv_r3_sec" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "inv_r3_blk_order_idx" ON "inv_r3_blk" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "inv_r3_blk_parent_id_idx" ON "inv_r3_blk" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "inv_r3_blk_path_idx" ON "inv_r3_blk" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_restaurants_block_sections_points_locations_order_idx" ON "_pages_v_blocks_restaurants_block_sections_points_locations" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_restaurants_block_sections_points_locations_parent_id_idx" ON "_pages_v_blocks_restaurants_block_sections_points_locations" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_restaurants_block_sections_points_order_idx" ON "_pages_v_blocks_restaurants_block_sections_points" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_restaurants_block_sections_points_parent_id_idx" ON "_pages_v_blocks_restaurants_block_sections_points" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_restaurants_block_sections_order_idx" ON "_pages_v_blocks_restaurants_block_sections" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_restaurants_block_sections_parent_id_idx" ON "_pages_v_blocks_restaurants_block_sections" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_restaurants_block_order_idx" ON "_pages_v_blocks_restaurants_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_restaurants_block_parent_id_idx" ON "_pages_v_blocks_restaurants_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_restaurants_block_path_idx" ON "_pages_v_blocks_restaurants_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_modal_form_popup_block_order_idx" ON "_pages_v_blocks_modal_form_popup_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_modal_form_popup_block_parent_id_idx" ON "_pages_v_blocks_modal_form_popup_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_modal_form_popup_block_path_idx" ON "_pages_v_blocks_modal_form_popup_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_visit_detail_items_v_order_idx" ON "_visit_detail_items_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_visit_detail_items_v_parent_id_idx" ON "_visit_detail_items_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_visit_detail_items_v_image_idx" ON "_visit_detail_items_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_visit_detail_sections_v_order_idx" ON "_visit_detail_sections_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_visit_detail_sections_v_parent_id_idx" ON "_visit_detail_sections_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_visit_detail_sections_v_path_idx" ON "_visit_detail_sections_v" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_vol_alt_slides_v_order_idx" ON "_vol_alt_slides_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_vol_alt_slides_v_parent_id_idx" ON "_vol_alt_slides_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_vol_alt_slides_v_image_idx" ON "_vol_alt_slides_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_vol_alt_block_v_order_idx" ON "_vol_alt_block_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_vol_alt_block_v_parent_id_idx" ON "_vol_alt_block_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_vol_alt_block_v_path_idx" ON "_vol_alt_block_v" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_inv_r3_items_v_order_idx" ON "_inv_r3_items_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_inv_r3_items_v_parent_id_idx" ON "_inv_r3_items_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_inv_r3_items_v_image_idx" ON "_inv_r3_items_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_inv_r3_sec_v_order_idx" ON "_inv_r3_sec_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_inv_r3_sec_v_parent_id_idx" ON "_inv_r3_sec_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_inv_r3_blk_v_order_idx" ON "_inv_r3_blk_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_inv_r3_blk_v_parent_id_idx" ON "_inv_r3_blk_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_inv_r3_blk_v_path_idx" ON "_inv_r3_blk_v" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_hero_links_link_content_order_idx" ON "live_hero_links_link_content" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_hero_links_link_content_parent_id_idx" ON "live_hero_links_link_content" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_hero_links_link_gallery_order_idx" ON "live_hero_links_link_gallery" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_hero_links_link_gallery_parent_id_idx" ON "live_hero_links_link_gallery" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_hero_links_link_gallery_image_idx" ON "live_hero_links_link_gallery" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_hero_links_order_idx" ON "live_hero_links" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_hero_links_parent_id_idx" ON "live_hero_links" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_hero_links_link_link_content_image_idx" ON "live_hero_links" USING btree ("link_content_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_explore_cards_order_idx" ON "live_blocks_explore_cards" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_explore_cards_parent_id_idx" ON "live_blocks_explore_cards" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_explore_cards_image_idx" ON "live_blocks_explore_cards" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_explore_cards_page_idx" ON "live_blocks_explore_cards" USING btree ("page_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_explore_order_idx" ON "live_blocks_explore" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_explore_parent_id_idx" ON "live_blocks_explore" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_explore_path_idx" ON "live_blocks_explore" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_fun_chennai_cards_order_idx" ON "live_blocks_fun_chennai_cards" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_fun_chennai_cards_parent_id_idx" ON "live_blocks_fun_chennai_cards" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_fun_chennai_cards_image_idx" ON "live_blocks_fun_chennai_cards" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_fun_chennai_cards_page_idx" ON "live_blocks_fun_chennai_cards" USING btree ("page_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_fun_chennai_order_idx" ON "live_blocks_fun_chennai" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_fun_chennai_parent_id_idx" ON "live_blocks_fun_chennai" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_fun_chennai_path_idx" ON "live_blocks_fun_chennai" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_startup_chennai_images_order_idx" ON "live_blocks_startup_chennai_images" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_startup_chennai_images_parent_id_idx" ON "live_blocks_startup_chennai_images" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_startup_chennai_images_image_idx" ON "live_blocks_startup_chennai_images" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_startup_chennai_images_page_idx" ON "live_blocks_startup_chennai_images" USING btree ("page_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_startup_chennai_order_idx" ON "live_blocks_startup_chennai" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_startup_chennai_parent_id_idx" ON "live_blocks_startup_chennai" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_startup_chennai_path_idx" ON "live_blocks_startup_chennai" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_chennai_investments_order_idx" ON "live_blocks_chennai_investments" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_chennai_investments_parent_id_idx" ON "live_blocks_chennai_investments" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_chennai_investments_path_idx" ON "live_blocks_chennai_investments" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_social_reel_slider_fallback_images_order_idx" ON "live_blocks_social_reel_slider_fallback_images" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_social_reel_slider_fallback_images_parent_id_idx" ON "live_blocks_social_reel_slider_fallback_images" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_social_reel_slider_fallback_images_image_idx" ON "live_blocks_social_reel_slider_fallback_images" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_social_reel_slider_order_idx" ON "live_blocks_social_reel_slider" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_social_reel_slider_parent_id_idx" ON "live_blocks_social_reel_slider" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_social_reel_slider_path_idx" ON "live_blocks_social_reel_slider" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_became_a_volunteer_order_idx" ON "live_blocks_became_a_volunteer" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_became_a_volunteer_parent_id_idx" ON "live_blocks_became_a_volunteer" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_became_a_volunteer_path_idx" ON "live_blocks_became_a_volunteer" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_became_a_volunteer_page_idx" ON "live_blocks_became_a_volunteer" USING btree ("page_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_events_calendar_order_idx" ON "live_blocks_events_calendar" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_events_calendar_parent_id_idx" ON "live_blocks_events_calendar" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_events_calendar_path_idx" ON "live_blocks_events_calendar" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_events_calendar_page_idx" ON "live_blocks_events_calendar" USING btree ("page_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_hero_slider_block_slides_order_idx" ON "live_blocks_hero_slider_block_slides" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_hero_slider_block_slides_parent_id_idx" ON "live_blocks_hero_slider_block_slides" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_hero_slider_block_slides_image_idx" ON "live_blocks_hero_slider_block_slides" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_hero_slider_block_slides_mobile_image_idx" ON "live_blocks_hero_slider_block_slides" USING btree ("mobile_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_hero_slider_block_order_idx" ON "live_blocks_hero_slider_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_hero_slider_block_parent_id_idx" ON "live_blocks_hero_slider_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_hero_slider_block_path_idx" ON "live_blocks_hero_slider_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_chezquizz_paragraphs_order_idx" ON "live_blocks_chezquizz_paragraphs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_chezquizz_paragraphs_parent_id_idx" ON "live_blocks_chezquizz_paragraphs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_chezquizz_order_idx" ON "live_blocks_chezquizz" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_chezquizz_parent_id_idx" ON "live_blocks_chezquizz" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_chezquizz_path_idx" ON "live_blocks_chezquizz" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_chezquizz_central_sketch_idx" ON "live_blocks_chezquizz" USING btree ("central_sketch_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_chezquizz_temple_sketch_idx" ON "live_blocks_chezquizz" USING btree ("temple_sketch_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_chezquizz_lighthouse_sketch_idx" ON "live_blocks_chezquizz" USING btree ("lighthouse_sketch_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_visitcategory_items_order_idx" ON "live_blocks_visitcategory_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_visitcategory_items_parent_id_idx" ON "live_blocks_visitcategory_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_visitcategory_items_image_idx" ON "live_blocks_visitcategory_items" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_visitcategory_items_page_idx" ON "live_blocks_visitcategory_items" USING btree ("page_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_visitcategory_order_idx" ON "live_blocks_visitcategory" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_visitcategory_parent_id_idx" ON "live_blocks_visitcategory" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_visitcategory_path_idx" ON "live_blocks_visitcategory" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_zig_zag_content_sections_order_idx" ON "live_blocks_zig_zag_content_sections" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_zig_zag_content_sections_parent_id_idx" ON "live_blocks_zig_zag_content_sections" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_zig_zag_content_sections_image_idx" ON "live_blocks_zig_zag_content_sections" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_zig_zag_content_order_idx" ON "live_blocks_zig_zag_content" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_zig_zag_content_parent_id_idx" ON "live_blocks_zig_zag_content" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_zig_zag_content_path_idx" ON "live_blocks_zig_zag_content" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_volunteer_became_section_order_idx" ON "live_blocks_volunteer_became_section" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_volunteer_became_section_parent_id_idx" ON "live_blocks_volunteer_became_section" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_volunteer_became_section_path_idx" ON "live_blocks_volunteer_became_section" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_main_page_banner_order_idx" ON "live_blocks_main_page_banner" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_main_page_banner_parent_id_idx" ON "live_blocks_main_page_banner" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_main_page_banner_path_idx" ON "live_blocks_main_page_banner" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_main_page_banner_image_idx" ON "live_blocks_main_page_banner" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_intro_text_block_order_idx" ON "live_blocks_intro_text_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_intro_text_block_parent_id_idx" ON "live_blocks_intro_text_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_intro_text_block_path_idx" ON "live_blocks_intro_text_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_infography_food_items_order_idx" ON "live_blocks_infography_food_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_infography_food_items_parent_id_idx" ON "live_blocks_infography_food_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_infography_food_items_image_idx" ON "live_blocks_infography_food_items" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_infography_food_items_page_idx" ON "live_blocks_infography_food_items" USING btree ("page_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_infography_order_idx" ON "live_blocks_infography" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_infography_parent_id_idx" ON "live_blocks_infography" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_infography_path_idx" ON "live_blocks_infography" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_two_column_feature_block_order_idx" ON "live_blocks_two_column_feature_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_two_column_feature_block_parent_id_idx" ON "live_blocks_two_column_feature_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_two_column_feature_block_path_idx" ON "live_blocks_two_column_feature_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_two_column_feature_block_tech_image_idx" ON "live_blocks_two_column_feature_block" USING btree ("tech_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_two_column_feature_block_edu_image_idx" ON "live_blocks_two_column_feature_block" USING btree ("edu_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_two_column_feature_block_tech_link_tech_link_page_idx" ON "live_blocks_two_column_feature_block" USING btree ("tech_link_page_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_two_column_feature_block_edu_link_edu_link_page_idx" ON "live_blocks_two_column_feature_block" USING btree ("edu_link_page_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_utilities_tabs_order_idx" ON "live_blocks_utilities_tabs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_utilities_tabs_parent_id_idx" ON "live_blocks_utilities_tabs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_utilities_tabs_image_idx" ON "live_blocks_utilities_tabs" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_utilities_order_idx" ON "live_blocks_utilities" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_utilities_parent_id_idx" ON "live_blocks_utilities" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_utilities_path_idx" ON "live_blocks_utilities" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_content_zone_carousel_cards_order_idx" ON "live_blocks_content_zone_carousel_cards" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_content_zone_carousel_cards_parent_id_idx" ON "live_blocks_content_zone_carousel_cards" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_content_zone_carousel_cards_image_idx" ON "live_blocks_content_zone_carousel_cards" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_content_zone_carousel_order_idx" ON "live_blocks_content_zone_carousel" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_content_zone_carousel_parent_id_idx" ON "live_blocks_content_zone_carousel" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_content_zone_carousel_path_idx" ON "live_blocks_content_zone_carousel" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_live_intror_section_order_idx" ON "live_blocks_live_intror_section" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_live_intror_section_parent_id_idx" ON "live_blocks_live_intror_section" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_live_intror_section_path_idx" ON "live_blocks_live_intror_section" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_live_intror_section_image_idx" ON "live_blocks_live_intror_section" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_chennai_life_essentials_essentials_order_idx" ON "live_blocks_chennai_life_essentials_essentials" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_chennai_life_essentials_essentials_parent_id_idx" ON "live_blocks_chennai_life_essentials_essentials" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_chennai_life_essentials_essentials_page_idx" ON "live_blocks_chennai_life_essentials_essentials" USING btree ("page_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_chennai_life_essentials_essentials_image_idx" ON "live_blocks_chennai_life_essentials_essentials" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_chennai_life_essentials_order_idx" ON "live_blocks_chennai_life_essentials" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_chennai_life_essentials_parent_id_idx" ON "live_blocks_chennai_life_essentials" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_chennai_life_essentials_path_idx" ON "live_blocks_chennai_life_essentials" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_investment_category_list_items_order_idx" ON "live_blocks_investment_category_list_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_investment_category_list_items_parent_id_idx" ON "live_blocks_investment_category_list_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_investment_category_list_items_image_idx" ON "live_blocks_investment_category_list_items" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_investment_category_list_order_idx" ON "live_blocks_investment_category_list" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_investment_category_list_parent_id_idx" ON "live_blocks_investment_category_list" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_investment_category_list_path_idx" ON "live_blocks_investment_category_list" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_investment_category_list_background_image_idx" ON "live_blocks_investment_category_list" USING btree ("background_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_text_hover_image_section_items_order_idx" ON "live_blocks_text_hover_image_section_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_text_hover_image_section_items_parent_id_idx" ON "live_blocks_text_hover_image_section_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_text_hover_image_section_items_page_idx" ON "live_blocks_text_hover_image_section_items" USING btree ("page_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_text_hover_image_section_items_image_idx" ON "live_blocks_text_hover_image_section_items" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_text_hover_image_section_order_idx" ON "live_blocks_text_hover_image_section" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_text_hover_image_section_parent_id_idx" ON "live_blocks_text_hover_image_section" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_text_hover_image_section_path_idx" ON "live_blocks_text_hover_image_section" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_trending_chennai_slider_order_idx" ON "live_blocks_trending_chennai_slider" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_trending_chennai_slider_parent_id_idx" ON "live_blocks_trending_chennai_slider" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_trending_chennai_slider_path_idx" ON "live_blocks_trending_chennai_slider" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_second_section_first_column_order_idx" ON "live_blocks_second_section_first_column" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_second_section_first_column_parent_id_idx" ON "live_blocks_second_section_first_column" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_second_section_second_column_order_idx" ON "live_blocks_second_section_second_column" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_second_section_second_column_parent_id_idx" ON "live_blocks_second_section_second_column" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_second_section_order_idx" ON "live_blocks_second_section" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_second_section_parent_id_idx" ON "live_blocks_second_section" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_second_section_path_idx" ON "live_blocks_second_section" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_second_section_icon_idx" ON "live_blocks_second_section" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_cricket_score_block_points_table_order_idx" ON "live_blocks_cricket_score_block_points_table" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_cricket_score_block_points_table_parent_id_idx" ON "live_blocks_cricket_score_block_points_table" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_cricket_score_block_points_table_team_logo_idx" ON "live_blocks_cricket_score_block_points_table" USING btree ("team_logo_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_cricket_score_block_order_idx" ON "live_blocks_cricket_score_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_cricket_score_block_parent_id_idx" ON "live_blocks_cricket_score_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_cricket_score_block_path_idx" ON "live_blocks_cricket_score_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_cricket_score_block_i_p_limage_idx" ON "live_blocks_cricket_score_block" USING btree ("i_p_limage_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_super_chennai_block_meta_items_order_idx" ON "live_blocks_conclave_super_chennai_block_meta_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_super_chennai_block_meta_items_parent_id_idx" ON "live_blocks_conclave_super_chennai_block_meta_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_super_chennai_block_meta_items_icon_idx" ON "live_blocks_conclave_super_chennai_block_meta_items" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_super_chennai_block_order_idx" ON "live_blocks_conclave_super_chennai_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_super_chennai_block_parent_id_idx" ON "live_blocks_conclave_super_chennai_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_super_chennai_block_path_idx" ON "live_blocks_conclave_super_chennai_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_about_block_paragraphs_order_idx" ON "live_blocks_conclave_about_block_paragraphs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_about_block_paragraphs_parent_id_idx" ON "live_blocks_conclave_about_block_paragraphs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_about_block_order_idx" ON "live_blocks_conclave_about_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_about_block_parent_id_idx" ON "live_blocks_conclave_about_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_about_block_path_idx" ON "live_blocks_conclave_about_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_about_block_image_idx" ON "live_blocks_conclave_about_block" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_agenda_block_agenda_items_speakers_order_idx" ON "live_blocks_conclave_agenda_block_agenda_items_speakers" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_agenda_block_agenda_items_speakers_parent_id_idx" ON "live_blocks_conclave_agenda_block_agenda_items_speakers" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_agenda_block_agenda_items_order_idx" ON "live_blocks_conclave_agenda_block_agenda_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_agenda_block_agenda_items_parent_id_idx" ON "live_blocks_conclave_agenda_block_agenda_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_agenda_block_order_idx" ON "live_blocks_conclave_agenda_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_agenda_block_parent_id_idx" ON "live_blocks_conclave_agenda_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_agenda_block_path_idx" ON "live_blocks_conclave_agenda_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_speakers_block_speakers_order_idx" ON "live_blocks_conclave_speakers_block_speakers" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_speakers_block_speakers_parent_id_idx" ON "live_blocks_conclave_speakers_block_speakers" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_speakers_block_speakers_image_idx" ON "live_blocks_conclave_speakers_block_speakers" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_speakers_block_order_idx" ON "live_blocks_conclave_speakers_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_speakers_block_parent_id_idx" ON "live_blocks_conclave_speakers_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_speakers_block_path_idx" ON "live_blocks_conclave_speakers_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_five_pillars_block_pillars_paragraphs_order_idx" ON "live_blocks_conclave_five_pillars_block_pillars_paragraphs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_five_pillars_block_pillars_paragraphs_parent_id_idx" ON "live_blocks_conclave_five_pillars_block_pillars_paragraphs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_five_pillars_block_pillars_order_idx" ON "live_blocks_conclave_five_pillars_block_pillars" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_five_pillars_block_pillars_parent_id_idx" ON "live_blocks_conclave_five_pillars_block_pillars" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_five_pillars_block_pillars_icon_idx" ON "live_blocks_conclave_five_pillars_block_pillars" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_five_pillars_block_order_idx" ON "live_blocks_conclave_five_pillars_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_five_pillars_block_parent_id_idx" ON "live_blocks_conclave_five_pillars_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_five_pillars_block_path_idx" ON "live_blocks_conclave_five_pillars_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_cta_block_order_idx" ON "live_blocks_conclave_cta_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_cta_block_parent_id_idx" ON "live_blocks_conclave_cta_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_cta_block_path_idx" ON "live_blocks_conclave_cta_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_cta_block_background_image_idx" ON "live_blocks_conclave_cta_block" USING btree ("background_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_cta_block_logo_image_idx" ON "live_blocks_conclave_cta_block" USING btree ("logo_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_partners_block_partners_order_idx" ON "live_blocks_conclave_partners_block_partners" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_partners_block_partners_parent_id_idx" ON "live_blocks_conclave_partners_block_partners" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_partners_block_partners_image_idx" ON "live_blocks_conclave_partners_block_partners" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_partners_block_partners_description_idx" ON "live_blocks_conclave_partners_block_partners" USING btree ("description_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_partners_block_order_idx" ON "live_blocks_conclave_partners_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_partners_block_parent_id_idx" ON "live_blocks_conclave_partners_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_partners_block_path_idx" ON "live_blocks_conclave_partners_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_gallery_block_gallery_items_order_idx" ON "live_blocks_conclave_gallery_block_gallery_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_gallery_block_gallery_items_parent_id_idx" ON "live_blocks_conclave_gallery_block_gallery_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_gallery_block_gallery_items_image_idx" ON "live_blocks_conclave_gallery_block_gallery_items" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_gallery_block_order_idx" ON "live_blocks_conclave_gallery_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_gallery_block_parent_id_idx" ON "live_blocks_conclave_gallery_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_gallery_block_path_idx" ON "live_blocks_conclave_gallery_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_conclave_gallery_block_featured_event_featured_event_image_idx" ON "live_blocks_conclave_gallery_block" USING btree ("featured_event_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_inner_page_hero_banner_block_breadcrumbs_order_idx" ON "live_blocks_inner_page_hero_banner_block_breadcrumbs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_inner_page_hero_banner_block_breadcrumbs_parent_id_idx" ON "live_blocks_inner_page_hero_banner_block_breadcrumbs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_inner_page_hero_banner_block_order_idx" ON "live_blocks_inner_page_hero_banner_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_inner_page_hero_banner_block_parent_id_idx" ON "live_blocks_inner_page_hero_banner_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_inner_page_hero_banner_block_path_idx" ON "live_blocks_inner_page_hero_banner_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_inner_page_hero_banner_block_banner_image_idx" ON "live_blocks_inner_page_hero_banner_block" USING btree ("banner_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_inner_page_hero_banner_block_mobile_banner_image_idx" ON "live_blocks_inner_page_hero_banner_block" USING btree ("mobile_banner_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_faq_section_block_faq_list_order_idx" ON "live_blocks_faq_section_block_faq_list" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_faq_section_block_faq_list_parent_id_idx" ON "live_blocks_faq_section_block_faq_list" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_faq_section_block_order_idx" ON "live_blocks_faq_section_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_faq_section_block_parent_id_idx" ON "live_blocks_faq_section_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_faq_section_block_path_idx" ON "live_blocks_faq_section_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_about_intro_block_paragraphs_order_idx" ON "live_blocks_about_intro_block_paragraphs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_about_intro_block_paragraphs_parent_id_idx" ON "live_blocks_about_intro_block_paragraphs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_about_intro_block_order_idx" ON "live_blocks_about_intro_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_about_intro_block_parent_id_idx" ON "live_blocks_about_intro_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_about_intro_block_path_idx" ON "live_blocks_about_intro_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_about_welcome_super_chennai_block_new_order_idx" ON "live_blocks_about_welcome_super_chennai_block_new" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_about_welcome_super_chennai_block_new_parent_id_idx" ON "live_blocks_about_welcome_super_chennai_block_new" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_about_welcome_super_chennai_block_new_path_idx" ON "live_blocks_about_welcome_super_chennai_block_new" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_about_welcome_super_chennai_block_new_image_idx" ON "live_blocks_about_welcome_super_chennai_block_new" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_vision_mission_block_order_idx" ON "live_blocks_vision_mission_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_vision_mission_block_parent_id_idx" ON "live_blocks_vision_mission_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_vision_mission_block_path_idx" ON "live_blocks_vision_mission_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_about_foundations_block_order_idx" ON "live_blocks_about_foundations_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_about_foundations_block_parent_id_idx" ON "live_blocks_about_foundations_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_about_foundations_block_path_idx" ON "live_blocks_about_foundations_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_about_foundations_block_image_idx" ON "live_blocks_about_foundations_block" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_about_namma_chennai_block_order_idx" ON "live_blocks_about_namma_chennai_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_about_namma_chennai_block_parent_id_idx" ON "live_blocks_about_namma_chennai_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_about_namma_chennai_block_path_idx" ON "live_blocks_about_namma_chennai_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_about_why_chennai_block_order_idx" ON "live_blocks_about_why_chennai_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_about_why_chennai_block_parent_id_idx" ON "live_blocks_about_why_chennai_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_about_why_chennai_block_path_idx" ON "live_blocks_about_why_chennai_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_invest_page_border_section_order_idx" ON "live_blocks_invest_page_border_section" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_invest_page_border_section_parent_id_idx" ON "live_blocks_invest_page_border_section" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_invest_page_border_section_path_idx" ON "live_blocks_invest_page_border_section" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_invest_page_tab_block_order_idx" ON "live_blocks_invest_page_tab_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_invest_page_tab_block_parent_id_idx" ON "live_blocks_invest_page_tab_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_invest_page_tab_block_path_idx" ON "live_blocks_invest_page_tab_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_invest_page_slider_block_order_idx" ON "live_blocks_invest_page_slider_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_invest_page_slider_block_parent_id_idx" ON "live_blocks_invest_page_slider_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_invest_page_slider_block_path_idx" ON "live_blocks_invest_page_slider_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_innovate_page_slider_block_order_idx" ON "live_blocks_innovate_page_slider_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_innovate_page_slider_block_parent_id_idx" ON "live_blocks_innovate_page_slider_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_innovate_page_slider_block_path_idx" ON "live_blocks_innovate_page_slider_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_innovate_info_section_block_order_idx" ON "live_blocks_innovate_info_section_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_innovate_info_section_block_parent_id_idx" ON "live_blocks_innovate_info_section_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_innovate_info_section_block_path_idx" ON "live_blocks_innovate_info_section_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_innovate_info_section_block_main_image_idx" ON "live_blocks_innovate_info_section_block" USING btree ("main_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_imagewith_content_order_idx" ON "live_blocks_imagewith_content" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_imagewith_content_parent_id_idx" ON "live_blocks_imagewith_content" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_imagewith_content_path_idx" ON "live_blocks_imagewith_content" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_imagewith_content_main_image_idx" ON "live_blocks_imagewith_content" USING btree ("main_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_image_without_content_block_order_idx" ON "live_blocks_image_without_content_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_image_without_content_block_parent_id_idx" ON "live_blocks_image_without_content_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_image_without_content_block_path_idx" ON "live_blocks_image_without_content_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_table_section_block_order_idx" ON "live_blocks_table_section_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_table_section_block_parent_id_idx" ON "live_blocks_table_section_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_table_section_block_path_idx" ON "live_blocks_table_section_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_inner_page_slider_block_order_idx" ON "live_blocks_inner_page_slider_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_inner_page_slider_block_parent_id_idx" ON "live_blocks_inner_page_slider_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_inner_page_slider_block_path_idx" ON "live_blocks_inner_page_slider_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_gallery_slider_with_popup_block_order_idx" ON "live_blocks_gallery_slider_with_popup_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_gallery_slider_with_popup_block_parent_id_idx" ON "live_blocks_gallery_slider_with_popup_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_gallery_slider_with_popup_block_path_idx" ON "live_blocks_gallery_slider_with_popup_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_benefit_sections_block_order_idx" ON "live_blocks_benefit_sections_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_benefit_sections_block_parent_id_idx" ON "live_blocks_benefit_sections_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_benefit_sections_block_path_idx" ON "live_blocks_benefit_sections_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_intro_pink_text_with_content_block_order_idx" ON "live_blocks_intro_pink_text_with_content_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_intro_pink_text_with_content_block_parent_id_idx" ON "live_blocks_intro_pink_text_with_content_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_intro_pink_text_with_content_block_path_idx" ON "live_blocks_intro_pink_text_with_content_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_work_network_section_block_order_idx" ON "live_blocks_work_network_section_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_work_network_section_block_parent_id_idx" ON "live_blocks_work_network_section_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_work_network_section_block_path_idx" ON "live_blocks_work_network_section_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_health_care_hospitals_block_order_idx" ON "live_blocks_health_care_hospitals_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_health_care_hospitals_block_parent_id_idx" ON "live_blocks_health_care_hospitals_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_health_care_hospitals_block_path_idx" ON "live_blocks_health_care_hospitals_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_restaurants_block_sections_points_locations_order_idx" ON "live_blocks_restaurants_block_sections_points_locations" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_restaurants_block_sections_points_locations_parent_id_idx" ON "live_blocks_restaurants_block_sections_points_locations" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_restaurants_block_sections_points_order_idx" ON "live_blocks_restaurants_block_sections_points" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_restaurants_block_sections_points_parent_id_idx" ON "live_blocks_restaurants_block_sections_points" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_restaurants_block_sections_order_idx" ON "live_blocks_restaurants_block_sections" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_restaurants_block_sections_parent_id_idx" ON "live_blocks_restaurants_block_sections" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_restaurants_block_order_idx" ON "live_blocks_restaurants_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_restaurants_block_parent_id_idx" ON "live_blocks_restaurants_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_restaurants_block_path_idx" ON "live_blocks_restaurants_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_modal_form_popup_block_order_idx" ON "live_blocks_modal_form_popup_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_modal_form_popup_block_parent_id_idx" ON "live_blocks_modal_form_popup_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_modal_form_popup_block_path_idx" ON "live_blocks_modal_form_popup_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_image_title_block_order_idx" ON "live_blocks_image_title_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_image_title_block_parent_id_idx" ON "live_blocks_image_title_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_image_title_block_path_idx" ON "live_blocks_image_title_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_image_title_block_image_idx" ON "live_blocks_image_title_block" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_info_section_block_points_order_idx" ON "live_blocks_info_section_block_points" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_info_section_block_points_parent_id_idx" ON "live_blocks_info_section_block_points" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_info_section_block_order_idx" ON "live_blocks_info_section_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_info_section_block_parent_id_idx" ON "live_blocks_info_section_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_info_section_block_path_idx" ON "live_blocks_info_section_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_info_section_block_icon_idx" ON "live_blocks_info_section_block" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_table_block_headers_order_idx" ON "live_blocks_table_block_headers" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_table_block_headers_parent_id_idx" ON "live_blocks_table_block_headers" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_table_block_rows_cells_order_idx" ON "live_blocks_table_block_rows_cells" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_table_block_rows_cells_parent_id_idx" ON "live_blocks_table_block_rows_cells" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_table_block_rows_order_idx" ON "live_blocks_table_block_rows" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_table_block_rows_parent_id_idx" ON "live_blocks_table_block_rows" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_table_block_order_idx" ON "live_blocks_table_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_table_block_parent_id_idx" ON "live_blocks_table_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_table_block_path_idx" ON "live_blocks_table_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_category_block_items_locations_order_idx" ON "live_blocks_category_block_items_locations" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_category_block_items_locations_parent_id_idx" ON "live_blocks_category_block_items_locations" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_category_block_items_order_idx" ON "live_blocks_category_block_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_category_block_items_parent_id_idx" ON "live_blocks_category_block_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_category_block_order_idx" ON "live_blocks_category_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_category_block_parent_id_idx" ON "live_blocks_category_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_category_block_path_idx" ON "live_blocks_category_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_llp_block_main_tabs_regions_order_idx" ON "live_blocks_llp_block_main_tabs_regions" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_llp_block_main_tabs_regions_parent_id_idx" ON "live_blocks_llp_block_main_tabs_regions" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_llp_block_main_tabs_regions_hero_image_idx" ON "live_blocks_llp_block_main_tabs_regions" USING btree ("hero_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_llp_block_main_tabs_order_idx" ON "live_blocks_llp_block_main_tabs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_llp_block_main_tabs_parent_id_idx" ON "live_blocks_llp_block_main_tabs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_llp_block_order_idx" ON "live_blocks_llp_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_llp_block_parent_id_idx" ON "live_blocks_llp_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_llp_block_path_idx" ON "live_blocks_llp_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_manifesto_section_block_slider_images_order_idx" ON "live_blocks_manifesto_section_block_slider_images" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_manifesto_section_block_slider_images_parent_id_idx" ON "live_blocks_manifesto_section_block_slider_images" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_manifesto_section_block_slider_images_image_idx" ON "live_blocks_manifesto_section_block_slider_images" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_manifesto_section_block_order_idx" ON "live_blocks_manifesto_section_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_manifesto_section_block_parent_id_idx" ON "live_blocks_manifesto_section_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_manifesto_section_block_path_idx" ON "live_blocks_manifesto_section_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_madras_block_paragraphs_order_idx" ON "live_blocks_metro_madras_block_paragraphs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_madras_block_paragraphs_parent_id_idx" ON "live_blocks_metro_madras_block_paragraphs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_madras_block_features_order_idx" ON "live_blocks_metro_madras_block_features" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_madras_block_features_parent_id_idx" ON "live_blocks_metro_madras_block_features" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_madras_block_features_custom_icon_idx" ON "live_blocks_metro_madras_block_features" USING btree ("custom_icon_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_madras_block_order_idx" ON "live_blocks_metro_madras_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_madras_block_parent_id_idx" ON "live_blocks_metro_madras_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_madras_block_path_idx" ON "live_blocks_metro_madras_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_madras_block_featured_image_idx" ON "live_blocks_metro_madras_block" USING btree ("featured_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_the_details_block_details_order_idx" ON "live_blocks_metro_the_details_block_details" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_the_details_block_details_parent_id_idx" ON "live_blocks_metro_the_details_block_details" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_the_details_block_details_custom_icon_idx" ON "live_blocks_metro_the_details_block_details" USING btree ("custom_icon_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_the_details_block_order_idx" ON "live_blocks_metro_the_details_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_the_details_block_parent_id_idx" ON "live_blocks_metro_the_details_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_the_details_block_path_idx" ON "live_blocks_metro_the_details_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_experience_block_highlights_order_idx" ON "live_blocks_metro_experience_block_highlights" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_experience_block_highlights_parent_id_idx" ON "live_blocks_metro_experience_block_highlights" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_experience_block_order_idx" ON "live_blocks_metro_experience_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_experience_block_parent_id_idx" ON "live_blocks_metro_experience_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_experience_block_path_idx" ON "live_blocks_metro_experience_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_guidelines_block_guidelines_order_idx" ON "live_blocks_metro_guidelines_block_guidelines" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_guidelines_block_guidelines_parent_id_idx" ON "live_blocks_metro_guidelines_block_guidelines" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_guidelines_block_order_idx" ON "live_blocks_metro_guidelines_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_guidelines_block_parent_id_idx" ON "live_blocks_metro_guidelines_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_guidelines_block_path_idx" ON "live_blocks_metro_guidelines_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_registration_block_order_idx" ON "live_blocks_metro_registration_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_registration_block_parent_id_idx" ON "live_blocks_metro_registration_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_registration_block_path_idx" ON "live_blocks_metro_registration_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_metro_registration_block_featured_image_idx" ON "live_blocks_metro_registration_block" USING btree ("featured_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_kite_festival_about_order_idx" ON "live_blocks_kite_festival_about" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_kite_festival_about_parent_id_idx" ON "live_blocks_kite_festival_about" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_kite_festival_about_path_idx" ON "live_blocks_kite_festival_about" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_kite_festival_about_featured_image_idx" ON "live_blocks_kite_festival_about" USING btree ("featured_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_kite_festival_highlights_highlights_list_order_idx" ON "live_blocks_kite_festival_highlights_highlights_list" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_kite_festival_highlights_highlights_list_parent_id_idx" ON "live_blocks_kite_festival_highlights_highlights_list" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_kite_festival_highlights_order_idx" ON "live_blocks_kite_festival_highlights" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_kite_festival_highlights_parent_id_idx" ON "live_blocks_kite_festival_highlights" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_kite_festival_highlights_path_idx" ON "live_blocks_kite_festival_highlights" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_namma_stories_videos_blockssss_order_idx" ON "live_blocks_namma_stories_videos_blockssss" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_namma_stories_videos_blockssss_parent_id_idx" ON "live_blocks_namma_stories_videos_blockssss" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_namma_stories_videos_blockssss_path_idx" ON "live_blocks_namma_stories_videos_blockssss" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_namma_stories_videos_blockssss_winner_thumbnail_idx" ON "live_blocks_namma_stories_videos_blockssss" USING btree ("winner_thumbnail_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_namma_stories_videos_blockssss_runner_up1_thumbnail_idx" ON "live_blocks_namma_stories_videos_blockssss" USING btree ("runner_up1_thumbnail_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_namma_stories_videos_blockssss_runner_up2_thumbnail_idx" ON "live_blocks_namma_stories_videos_blockssss" USING btree ("runner_up2_thumbnail_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_namma_stories_news_article_section_order_idx" ON "live_blocks_namma_stories_news_article_section" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_namma_stories_news_article_section_parent_id_idx" ON "live_blocks_namma_stories_news_article_section" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_namma_stories_news_article_section_path_idx" ON "live_blocks_namma_stories_news_article_section" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_event_closed_notice_block_order_idx" ON "live_blocks_event_closed_notice_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_event_closed_notice_block_parent_id_idx" ON "live_blocks_event_closed_notice_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_event_closed_notice_block_path_idx" ON "live_blocks_event_closed_notice_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_event_closed_notice_block_bg_decoration_image_idx" ON "live_blocks_event_closed_notice_block" USING btree ("bg_decoration_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_car_rally_block_order_idx" ON "live_blocks_car_rally_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_car_rally_block_parent_id_idx" ON "live_blocks_car_rally_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_car_rally_block_path_idx" ON "live_blocks_car_rally_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_car_rally_block_banner_image_idx" ON "live_blocks_car_rally_block" USING btree ("banner_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_namma_stories_gen_z_stage_block_order_idx" ON "live_blocks_namma_stories_gen_z_stage_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_namma_stories_gen_z_stage_block_parent_id_idx" ON "live_blocks_namma_stories_gen_z_stage_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_namma_stories_gen_z_stage_block_path_idx" ON "live_blocks_namma_stories_gen_z_stage_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_why_join_super_chennai_block_order_idx" ON "live_blocks_why_join_super_chennai_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_why_join_super_chennai_block_parent_id_idx" ON "live_blocks_why_join_super_chennai_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_why_join_super_chennai_block_path_idx" ON "live_blocks_why_join_super_chennai_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_how_to_join_timeline_block_order_idx" ON "live_blocks_how_to_join_timeline_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_how_to_join_timeline_block_parent_id_idx" ON "live_blocks_how_to_join_timeline_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_how_to_join_timeline_block_path_idx" ON "live_blocks_how_to_join_timeline_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_contact_sales_form_block_order_idx" ON "live_blocks_contact_sales_form_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_contact_sales_form_block_parent_id_idx" ON "live_blocks_contact_sales_form_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_contact_sales_form_block_path_idx" ON "live_blocks_contact_sales_form_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_contact_sales_form_block_hero_image_idx" ON "live_blocks_contact_sales_form_block" USING btree ("hero_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_super_chennai_quiz_block_order_idx" ON "live_blocks_super_chennai_quiz_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_super_chennai_quiz_block_parent_id_idx" ON "live_blocks_super_chennai_quiz_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_super_chennai_quiz_block_path_idx" ON "live_blocks_super_chennai_quiz_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_super_chennai_quiz_block_banner_image_idx" ON "live_blocks_super_chennai_quiz_block" USING btree ("banner_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_super_chennai_quiz_block_powered_by_logo_idx" ON "live_blocks_super_chennai_quiz_block" USING btree ("powered_by_logo_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_media_highlights_gallery_block_order_idx" ON "live_blocks_media_highlights_gallery_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_media_highlights_gallery_block_parent_id_idx" ON "live_blocks_media_highlights_gallery_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_media_highlights_gallery_block_path_idx" ON "live_blocks_media_highlights_gallery_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_a_i_art_challenge_block_order_idx" ON "live_blocks_a_i_art_challenge_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_a_i_art_challenge_block_parent_id_idx" ON "live_blocks_a_i_art_challenge_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_a_i_art_challenge_block_path_idx" ON "live_blocks_a_i_art_challenge_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_arratai_content_order_idx" ON "live_blocks_arratai_content" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_arratai_content_parent_id_idx" ON "live_blocks_arratai_content" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_arratai_content_path_idx" ON "live_blocks_arratai_content" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_global_search_filters_options_order_idx" ON "live_blocks_global_search_filters_options" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_global_search_filters_options_parent_id_idx" ON "live_blocks_global_search_filters_options" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_global_search_filters_order_idx" ON "live_blocks_global_search_filters" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_global_search_filters_parent_id_idx" ON "live_blocks_global_search_filters" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_global_search_order_idx" ON "live_blocks_global_search" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_global_search_parent_id_idx" ON "live_blocks_global_search" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_global_search_path_idx" ON "live_blocks_global_search" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_popup_banner_order_idx" ON "live_blocks_popup_banner" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_popup_banner_parent_id_idx" ON "live_blocks_popup_banner" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_popup_banner_path_idx" ON "live_blocks_popup_banner" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_popup_banner_popup_image_idx" ON "live_blocks_popup_banner" USING btree ("popup_image_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_form_popup_order_idx" ON "live_blocks_form_popup" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_form_popup_parent_id_idx" ON "live_blocks_form_popup" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_form_popup_path_idx" ON "live_blocks_form_popup" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_lets_talk_chennai_block_order_idx" ON "live_blocks_lets_talk_chennai_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_lets_talk_chennai_block_parent_id_idx" ON "live_blocks_lets_talk_chennai_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_lets_talk_chennai_block_path_idx" ON "live_blocks_lets_talk_chennai_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "live_blocks_become_a_volunteer_block_order_idx" ON "live_blocks_become_a_volunteer_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_blocks_become_a_volunteer_block_parent_id_idx" ON "live_blocks_become_a_volunteer_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "live_blocks_become_a_volunteer_block_path_idx" ON "live_blocks_become_a_volunteer_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_version_hero_links_link_content_order_idx" ON "_live_v_version_hero_links_link_content" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_version_hero_links_link_content_parent_id_idx" ON "_live_v_version_hero_links_link_content" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_version_hero_links_link_gallery_order_idx" ON "_live_v_version_hero_links_link_gallery" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_version_hero_links_link_gallery_parent_id_idx" ON "_live_v_version_hero_links_link_gallery" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_version_hero_links_link_gallery_image_idx" ON "_live_v_version_hero_links_link_gallery" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_version_hero_links_order_idx" ON "_live_v_version_hero_links" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_version_hero_links_parent_id_idx" ON "_live_v_version_hero_links" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_version_hero_links_link_link_content_image_idx" ON "_live_v_version_hero_links" USING btree ("link_content_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_explore_cards_order_idx" ON "_live_v_blocks_explore_cards" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_explore_cards_parent_id_idx" ON "_live_v_blocks_explore_cards" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_explore_cards_image_idx" ON "_live_v_blocks_explore_cards" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_explore_cards_page_idx" ON "_live_v_blocks_explore_cards" USING btree ("page_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_explore_order_idx" ON "_live_v_blocks_explore" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_explore_parent_id_idx" ON "_live_v_blocks_explore" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_explore_path_idx" ON "_live_v_blocks_explore" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_fun_chennai_cards_order_idx" ON "_live_v_blocks_fun_chennai_cards" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_fun_chennai_cards_parent_id_idx" ON "_live_v_blocks_fun_chennai_cards" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_fun_chennai_cards_image_idx" ON "_live_v_blocks_fun_chennai_cards" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_fun_chennai_cards_page_idx" ON "_live_v_blocks_fun_chennai_cards" USING btree ("page_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_fun_chennai_order_idx" ON "_live_v_blocks_fun_chennai" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_fun_chennai_parent_id_idx" ON "_live_v_blocks_fun_chennai" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_fun_chennai_path_idx" ON "_live_v_blocks_fun_chennai" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_startup_chennai_images_order_idx" ON "_live_v_blocks_startup_chennai_images" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_startup_chennai_images_parent_id_idx" ON "_live_v_blocks_startup_chennai_images" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_startup_chennai_images_image_idx" ON "_live_v_blocks_startup_chennai_images" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_startup_chennai_images_page_idx" ON "_live_v_blocks_startup_chennai_images" USING btree ("page_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_startup_chennai_order_idx" ON "_live_v_blocks_startup_chennai" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_startup_chennai_parent_id_idx" ON "_live_v_blocks_startup_chennai" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_startup_chennai_path_idx" ON "_live_v_blocks_startup_chennai" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_chennai_investments_order_idx" ON "_live_v_blocks_chennai_investments" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_chennai_investments_parent_id_idx" ON "_live_v_blocks_chennai_investments" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_chennai_investments_path_idx" ON "_live_v_blocks_chennai_investments" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_social_reel_slider_fallback_images_order_idx" ON "_live_v_blocks_social_reel_slider_fallback_images" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_social_reel_slider_fallback_images_parent_id_idx" ON "_live_v_blocks_social_reel_slider_fallback_images" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_social_reel_slider_fallback_images_image_idx" ON "_live_v_blocks_social_reel_slider_fallback_images" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_social_reel_slider_order_idx" ON "_live_v_blocks_social_reel_slider" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_social_reel_slider_parent_id_idx" ON "_live_v_blocks_social_reel_slider" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_social_reel_slider_path_idx" ON "_live_v_blocks_social_reel_slider" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_became_a_volunteer_order_idx" ON "_live_v_blocks_became_a_volunteer" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_became_a_volunteer_parent_id_idx" ON "_live_v_blocks_became_a_volunteer" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_became_a_volunteer_path_idx" ON "_live_v_blocks_became_a_volunteer" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_became_a_volunteer_page_idx" ON "_live_v_blocks_became_a_volunteer" USING btree ("page_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_events_calendar_order_idx" ON "_live_v_blocks_events_calendar" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_events_calendar_parent_id_idx" ON "_live_v_blocks_events_calendar" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_events_calendar_path_idx" ON "_live_v_blocks_events_calendar" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_events_calendar_page_idx" ON "_live_v_blocks_events_calendar" USING btree ("page_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_hero_slider_block_slides_order_idx" ON "_live_v_blocks_hero_slider_block_slides" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_hero_slider_block_slides_parent_id_idx" ON "_live_v_blocks_hero_slider_block_slides" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_hero_slider_block_slides_image_idx" ON "_live_v_blocks_hero_slider_block_slides" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_hero_slider_block_slides_mobile_image_idx" ON "_live_v_blocks_hero_slider_block_slides" USING btree ("mobile_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_hero_slider_block_order_idx" ON "_live_v_blocks_hero_slider_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_hero_slider_block_parent_id_idx" ON "_live_v_blocks_hero_slider_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_hero_slider_block_path_idx" ON "_live_v_blocks_hero_slider_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_chezquizz_paragraphs_order_idx" ON "_live_v_blocks_chezquizz_paragraphs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_chezquizz_paragraphs_parent_id_idx" ON "_live_v_blocks_chezquizz_paragraphs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_chezquizz_order_idx" ON "_live_v_blocks_chezquizz" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_chezquizz_parent_id_idx" ON "_live_v_blocks_chezquizz" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_chezquizz_path_idx" ON "_live_v_blocks_chezquizz" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_chezquizz_central_sketch_idx" ON "_live_v_blocks_chezquizz" USING btree ("central_sketch_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_chezquizz_temple_sketch_idx" ON "_live_v_blocks_chezquizz" USING btree ("temple_sketch_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_chezquizz_lighthouse_sketch_idx" ON "_live_v_blocks_chezquizz" USING btree ("lighthouse_sketch_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_visitcategory_items_order_idx" ON "_live_v_blocks_visitcategory_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_visitcategory_items_parent_id_idx" ON "_live_v_blocks_visitcategory_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_visitcategory_items_image_idx" ON "_live_v_blocks_visitcategory_items" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_visitcategory_items_page_idx" ON "_live_v_blocks_visitcategory_items" USING btree ("page_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_visitcategory_order_idx" ON "_live_v_blocks_visitcategory" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_visitcategory_parent_id_idx" ON "_live_v_blocks_visitcategory" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_visitcategory_path_idx" ON "_live_v_blocks_visitcategory" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_zig_zag_content_sections_order_idx" ON "_live_v_blocks_zig_zag_content_sections" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_zig_zag_content_sections_parent_id_idx" ON "_live_v_blocks_zig_zag_content_sections" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_zig_zag_content_sections_image_idx" ON "_live_v_blocks_zig_zag_content_sections" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_zig_zag_content_order_idx" ON "_live_v_blocks_zig_zag_content" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_zig_zag_content_parent_id_idx" ON "_live_v_blocks_zig_zag_content" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_zig_zag_content_path_idx" ON "_live_v_blocks_zig_zag_content" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_volunteer_became_section_order_idx" ON "_live_v_blocks_volunteer_became_section" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_volunteer_became_section_parent_id_idx" ON "_live_v_blocks_volunteer_became_section" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_volunteer_became_section_path_idx" ON "_live_v_blocks_volunteer_became_section" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_main_page_banner_order_idx" ON "_live_v_blocks_main_page_banner" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_main_page_banner_parent_id_idx" ON "_live_v_blocks_main_page_banner" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_main_page_banner_path_idx" ON "_live_v_blocks_main_page_banner" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_main_page_banner_image_idx" ON "_live_v_blocks_main_page_banner" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_intro_text_block_order_idx" ON "_live_v_blocks_intro_text_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_intro_text_block_parent_id_idx" ON "_live_v_blocks_intro_text_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_intro_text_block_path_idx" ON "_live_v_blocks_intro_text_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_infography_food_items_order_idx" ON "_live_v_blocks_infography_food_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_infography_food_items_parent_id_idx" ON "_live_v_blocks_infography_food_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_infography_food_items_image_idx" ON "_live_v_blocks_infography_food_items" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_infography_food_items_page_idx" ON "_live_v_blocks_infography_food_items" USING btree ("page_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_infography_order_idx" ON "_live_v_blocks_infography" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_infography_parent_id_idx" ON "_live_v_blocks_infography" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_infography_path_idx" ON "_live_v_blocks_infography" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_two_column_feature_block_order_idx" ON "_live_v_blocks_two_column_feature_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_two_column_feature_block_parent_id_idx" ON "_live_v_blocks_two_column_feature_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_two_column_feature_block_path_idx" ON "_live_v_blocks_two_column_feature_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_two_column_feature_block_tech_image_idx" ON "_live_v_blocks_two_column_feature_block" USING btree ("tech_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_two_column_feature_block_edu_image_idx" ON "_live_v_blocks_two_column_feature_block" USING btree ("edu_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_two_column_feature_block_tech_link_tech_link_page_idx" ON "_live_v_blocks_two_column_feature_block" USING btree ("tech_link_page_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_two_column_feature_block_edu_link_edu_link_page_idx" ON "_live_v_blocks_two_column_feature_block" USING btree ("edu_link_page_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_utilities_tabs_order_idx" ON "_live_v_blocks_utilities_tabs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_utilities_tabs_parent_id_idx" ON "_live_v_blocks_utilities_tabs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_utilities_tabs_image_idx" ON "_live_v_blocks_utilities_tabs" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_utilities_order_idx" ON "_live_v_blocks_utilities" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_utilities_parent_id_idx" ON "_live_v_blocks_utilities" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_utilities_path_idx" ON "_live_v_blocks_utilities" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_content_zone_carousel_cards_order_idx" ON "_live_v_blocks_content_zone_carousel_cards" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_content_zone_carousel_cards_parent_id_idx" ON "_live_v_blocks_content_zone_carousel_cards" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_content_zone_carousel_cards_image_idx" ON "_live_v_blocks_content_zone_carousel_cards" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_content_zone_carousel_order_idx" ON "_live_v_blocks_content_zone_carousel" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_content_zone_carousel_parent_id_idx" ON "_live_v_blocks_content_zone_carousel" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_content_zone_carousel_path_idx" ON "_live_v_blocks_content_zone_carousel" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_live_intror_section_order_idx" ON "_live_v_blocks_live_intror_section" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_live_intror_section_parent_id_idx" ON "_live_v_blocks_live_intror_section" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_live_intror_section_path_idx" ON "_live_v_blocks_live_intror_section" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_live_intror_section_image_idx" ON "_live_v_blocks_live_intror_section" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_chennai_life_essentials_essentials_order_idx" ON "_live_v_blocks_chennai_life_essentials_essentials" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_chennai_life_essentials_essentials_parent_id_idx" ON "_live_v_blocks_chennai_life_essentials_essentials" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_chennai_life_essentials_essentials_page_idx" ON "_live_v_blocks_chennai_life_essentials_essentials" USING btree ("page_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_chennai_life_essentials_essentials_image_idx" ON "_live_v_blocks_chennai_life_essentials_essentials" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_chennai_life_essentials_order_idx" ON "_live_v_blocks_chennai_life_essentials" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_chennai_life_essentials_parent_id_idx" ON "_live_v_blocks_chennai_life_essentials" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_chennai_life_essentials_path_idx" ON "_live_v_blocks_chennai_life_essentials" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_investment_category_list_items_order_idx" ON "_live_v_blocks_investment_category_list_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_investment_category_list_items_parent_id_idx" ON "_live_v_blocks_investment_category_list_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_investment_category_list_items_image_idx" ON "_live_v_blocks_investment_category_list_items" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_investment_category_list_order_idx" ON "_live_v_blocks_investment_category_list" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_investment_category_list_parent_id_idx" ON "_live_v_blocks_investment_category_list" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_investment_category_list_path_idx" ON "_live_v_blocks_investment_category_list" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_investment_category_list_background_image_idx" ON "_live_v_blocks_investment_category_list" USING btree ("background_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_text_hover_image_section_items_order_idx" ON "_live_v_blocks_text_hover_image_section_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_text_hover_image_section_items_parent_id_idx" ON "_live_v_blocks_text_hover_image_section_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_text_hover_image_section_items_page_idx" ON "_live_v_blocks_text_hover_image_section_items" USING btree ("page_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_text_hover_image_section_items_image_idx" ON "_live_v_blocks_text_hover_image_section_items" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_text_hover_image_section_order_idx" ON "_live_v_blocks_text_hover_image_section" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_text_hover_image_section_parent_id_idx" ON "_live_v_blocks_text_hover_image_section" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_text_hover_image_section_path_idx" ON "_live_v_blocks_text_hover_image_section" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_trending_chennai_slider_order_idx" ON "_live_v_blocks_trending_chennai_slider" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_trending_chennai_slider_parent_id_idx" ON "_live_v_blocks_trending_chennai_slider" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_trending_chennai_slider_path_idx" ON "_live_v_blocks_trending_chennai_slider" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_second_section_first_column_order_idx" ON "_live_v_blocks_second_section_first_column" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_second_section_first_column_parent_id_idx" ON "_live_v_blocks_second_section_first_column" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_second_section_second_column_order_idx" ON "_live_v_blocks_second_section_second_column" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_second_section_second_column_parent_id_idx" ON "_live_v_blocks_second_section_second_column" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_second_section_order_idx" ON "_live_v_blocks_second_section" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_second_section_parent_id_idx" ON "_live_v_blocks_second_section" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_second_section_path_idx" ON "_live_v_blocks_second_section" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_second_section_icon_idx" ON "_live_v_blocks_second_section" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_cricket_score_block_points_table_order_idx" ON "_live_v_blocks_cricket_score_block_points_table" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_cricket_score_block_points_table_parent_id_idx" ON "_live_v_blocks_cricket_score_block_points_table" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_cricket_score_block_points_table_team_logo_idx" ON "_live_v_blocks_cricket_score_block_points_table" USING btree ("team_logo_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_cricket_score_block_order_idx" ON "_live_v_blocks_cricket_score_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_cricket_score_block_parent_id_idx" ON "_live_v_blocks_cricket_score_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_cricket_score_block_path_idx" ON "_live_v_blocks_cricket_score_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_cricket_score_block_i_p_limage_idx" ON "_live_v_blocks_cricket_score_block" USING btree ("i_p_limage_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_super_chennai_block_meta_items_order_idx" ON "_live_v_blocks_conclave_super_chennai_block_meta_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_super_chennai_block_meta_items_parent_id_idx" ON "_live_v_blocks_conclave_super_chennai_block_meta_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_super_chennai_block_meta_items_icon_idx" ON "_live_v_blocks_conclave_super_chennai_block_meta_items" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_super_chennai_block_order_idx" ON "_live_v_blocks_conclave_super_chennai_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_super_chennai_block_parent_id_idx" ON "_live_v_blocks_conclave_super_chennai_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_super_chennai_block_path_idx" ON "_live_v_blocks_conclave_super_chennai_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_about_block_paragraphs_order_idx" ON "_live_v_blocks_conclave_about_block_paragraphs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_about_block_paragraphs_parent_id_idx" ON "_live_v_blocks_conclave_about_block_paragraphs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_about_block_order_idx" ON "_live_v_blocks_conclave_about_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_about_block_parent_id_idx" ON "_live_v_blocks_conclave_about_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_about_block_path_idx" ON "_live_v_blocks_conclave_about_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_about_block_image_idx" ON "_live_v_blocks_conclave_about_block" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_agenda_block_agenda_items_speakers_order_idx" ON "_live_v_blocks_conclave_agenda_block_agenda_items_speakers" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_agenda_block_agenda_items_speakers_parent_id_idx" ON "_live_v_blocks_conclave_agenda_block_agenda_items_speakers" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_agenda_block_agenda_items_order_idx" ON "_live_v_blocks_conclave_agenda_block_agenda_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_agenda_block_agenda_items_parent_id_idx" ON "_live_v_blocks_conclave_agenda_block_agenda_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_agenda_block_order_idx" ON "_live_v_blocks_conclave_agenda_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_agenda_block_parent_id_idx" ON "_live_v_blocks_conclave_agenda_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_agenda_block_path_idx" ON "_live_v_blocks_conclave_agenda_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_speakers_block_speakers_order_idx" ON "_live_v_blocks_conclave_speakers_block_speakers" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_speakers_block_speakers_parent_id_idx" ON "_live_v_blocks_conclave_speakers_block_speakers" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_speakers_block_speakers_image_idx" ON "_live_v_blocks_conclave_speakers_block_speakers" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_speakers_block_order_idx" ON "_live_v_blocks_conclave_speakers_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_speakers_block_parent_id_idx" ON "_live_v_blocks_conclave_speakers_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_speakers_block_path_idx" ON "_live_v_blocks_conclave_speakers_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_five_pillars_block_pillars_paragraphs_order_idx" ON "_live_v_blocks_conclave_five_pillars_block_pillars_paragraphs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_five_pillars_block_pillars_paragraphs_parent_id_idx" ON "_live_v_blocks_conclave_five_pillars_block_pillars_paragraphs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_five_pillars_block_pillars_order_idx" ON "_live_v_blocks_conclave_five_pillars_block_pillars" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_five_pillars_block_pillars_parent_id_idx" ON "_live_v_blocks_conclave_five_pillars_block_pillars" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_five_pillars_block_pillars_icon_idx" ON "_live_v_blocks_conclave_five_pillars_block_pillars" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_five_pillars_block_order_idx" ON "_live_v_blocks_conclave_five_pillars_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_five_pillars_block_parent_id_idx" ON "_live_v_blocks_conclave_five_pillars_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_five_pillars_block_path_idx" ON "_live_v_blocks_conclave_five_pillars_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_cta_block_order_idx" ON "_live_v_blocks_conclave_cta_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_cta_block_parent_id_idx" ON "_live_v_blocks_conclave_cta_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_cta_block_path_idx" ON "_live_v_blocks_conclave_cta_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_cta_block_background_image_idx" ON "_live_v_blocks_conclave_cta_block" USING btree ("background_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_cta_block_logo_image_idx" ON "_live_v_blocks_conclave_cta_block" USING btree ("logo_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_partners_block_partners_order_idx" ON "_live_v_blocks_conclave_partners_block_partners" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_partners_block_partners_parent_id_idx" ON "_live_v_blocks_conclave_partners_block_partners" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_partners_block_partners_image_idx" ON "_live_v_blocks_conclave_partners_block_partners" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_partners_block_partners_description_idx" ON "_live_v_blocks_conclave_partners_block_partners" USING btree ("description_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_partners_block_order_idx" ON "_live_v_blocks_conclave_partners_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_partners_block_parent_id_idx" ON "_live_v_blocks_conclave_partners_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_partners_block_path_idx" ON "_live_v_blocks_conclave_partners_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_gallery_block_gallery_items_order_idx" ON "_live_v_blocks_conclave_gallery_block_gallery_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_gallery_block_gallery_items_parent_id_idx" ON "_live_v_blocks_conclave_gallery_block_gallery_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_gallery_block_gallery_items_image_idx" ON "_live_v_blocks_conclave_gallery_block_gallery_items" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_gallery_block_order_idx" ON "_live_v_blocks_conclave_gallery_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_gallery_block_parent_id_idx" ON "_live_v_blocks_conclave_gallery_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_gallery_block_path_idx" ON "_live_v_blocks_conclave_gallery_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_conclave_gallery_block_featured_event_featured_event_image_idx" ON "_live_v_blocks_conclave_gallery_block" USING btree ("featured_event_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_inner_page_hero_banner_block_breadcrumbs_order_idx" ON "_live_v_blocks_inner_page_hero_banner_block_breadcrumbs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_inner_page_hero_banner_block_breadcrumbs_parent_id_idx" ON "_live_v_blocks_inner_page_hero_banner_block_breadcrumbs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_inner_page_hero_banner_block_order_idx" ON "_live_v_blocks_inner_page_hero_banner_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_inner_page_hero_banner_block_parent_id_idx" ON "_live_v_blocks_inner_page_hero_banner_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_inner_page_hero_banner_block_path_idx" ON "_live_v_blocks_inner_page_hero_banner_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_inner_page_hero_banner_block_banner_image_idx" ON "_live_v_blocks_inner_page_hero_banner_block" USING btree ("banner_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_inner_page_hero_banner_block_mobile_banner_image_idx" ON "_live_v_blocks_inner_page_hero_banner_block" USING btree ("mobile_banner_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_faq_section_block_faq_list_order_idx" ON "_live_v_blocks_faq_section_block_faq_list" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_faq_section_block_faq_list_parent_id_idx" ON "_live_v_blocks_faq_section_block_faq_list" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_faq_section_block_order_idx" ON "_live_v_blocks_faq_section_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_faq_section_block_parent_id_idx" ON "_live_v_blocks_faq_section_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_faq_section_block_path_idx" ON "_live_v_blocks_faq_section_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_about_intro_block_paragraphs_order_idx" ON "_live_v_blocks_about_intro_block_paragraphs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_about_intro_block_paragraphs_parent_id_idx" ON "_live_v_blocks_about_intro_block_paragraphs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_about_intro_block_order_idx" ON "_live_v_blocks_about_intro_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_about_intro_block_parent_id_idx" ON "_live_v_blocks_about_intro_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_about_intro_block_path_idx" ON "_live_v_blocks_about_intro_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_about_welcome_super_chennai_block_new_order_idx" ON "_live_v_blocks_about_welcome_super_chennai_block_new" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_about_welcome_super_chennai_block_new_parent_id_idx" ON "_live_v_blocks_about_welcome_super_chennai_block_new" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_about_welcome_super_chennai_block_new_path_idx" ON "_live_v_blocks_about_welcome_super_chennai_block_new" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_about_welcome_super_chennai_block_new_image_idx" ON "_live_v_blocks_about_welcome_super_chennai_block_new" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_vision_mission_block_order_idx" ON "_live_v_blocks_vision_mission_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_vision_mission_block_parent_id_idx" ON "_live_v_blocks_vision_mission_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_vision_mission_block_path_idx" ON "_live_v_blocks_vision_mission_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_about_foundations_block_order_idx" ON "_live_v_blocks_about_foundations_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_about_foundations_block_parent_id_idx" ON "_live_v_blocks_about_foundations_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_about_foundations_block_path_idx" ON "_live_v_blocks_about_foundations_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_about_foundations_block_image_idx" ON "_live_v_blocks_about_foundations_block" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_about_namma_chennai_block_order_idx" ON "_live_v_blocks_about_namma_chennai_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_about_namma_chennai_block_parent_id_idx" ON "_live_v_blocks_about_namma_chennai_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_about_namma_chennai_block_path_idx" ON "_live_v_blocks_about_namma_chennai_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_about_why_chennai_block_order_idx" ON "_live_v_blocks_about_why_chennai_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_about_why_chennai_block_parent_id_idx" ON "_live_v_blocks_about_why_chennai_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_about_why_chennai_block_path_idx" ON "_live_v_blocks_about_why_chennai_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_invest_page_border_section_order_idx" ON "_live_v_blocks_invest_page_border_section" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_invest_page_border_section_parent_id_idx" ON "_live_v_blocks_invest_page_border_section" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_invest_page_border_section_path_idx" ON "_live_v_blocks_invest_page_border_section" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_invest_page_tab_block_order_idx" ON "_live_v_blocks_invest_page_tab_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_invest_page_tab_block_parent_id_idx" ON "_live_v_blocks_invest_page_tab_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_invest_page_tab_block_path_idx" ON "_live_v_blocks_invest_page_tab_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_invest_page_slider_block_order_idx" ON "_live_v_blocks_invest_page_slider_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_invest_page_slider_block_parent_id_idx" ON "_live_v_blocks_invest_page_slider_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_invest_page_slider_block_path_idx" ON "_live_v_blocks_invest_page_slider_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_innovate_page_slider_block_order_idx" ON "_live_v_blocks_innovate_page_slider_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_innovate_page_slider_block_parent_id_idx" ON "_live_v_blocks_innovate_page_slider_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_innovate_page_slider_block_path_idx" ON "_live_v_blocks_innovate_page_slider_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_innovate_info_section_block_order_idx" ON "_live_v_blocks_innovate_info_section_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_innovate_info_section_block_parent_id_idx" ON "_live_v_blocks_innovate_info_section_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_innovate_info_section_block_path_idx" ON "_live_v_blocks_innovate_info_section_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_innovate_info_section_block_main_image_idx" ON "_live_v_blocks_innovate_info_section_block" USING btree ("main_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_imagewith_content_order_idx" ON "_live_v_blocks_imagewith_content" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_imagewith_content_parent_id_idx" ON "_live_v_blocks_imagewith_content" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_imagewith_content_path_idx" ON "_live_v_blocks_imagewith_content" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_imagewith_content_main_image_idx" ON "_live_v_blocks_imagewith_content" USING btree ("main_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_image_without_content_block_order_idx" ON "_live_v_blocks_image_without_content_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_image_without_content_block_parent_id_idx" ON "_live_v_blocks_image_without_content_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_image_without_content_block_path_idx" ON "_live_v_blocks_image_without_content_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_table_section_block_order_idx" ON "_live_v_blocks_table_section_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_table_section_block_parent_id_idx" ON "_live_v_blocks_table_section_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_table_section_block_path_idx" ON "_live_v_blocks_table_section_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_inner_page_slider_block_order_idx" ON "_live_v_blocks_inner_page_slider_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_inner_page_slider_block_parent_id_idx" ON "_live_v_blocks_inner_page_slider_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_inner_page_slider_block_path_idx" ON "_live_v_blocks_inner_page_slider_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_gallery_slider_with_popup_block_order_idx" ON "_live_v_blocks_gallery_slider_with_popup_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_gallery_slider_with_popup_block_parent_id_idx" ON "_live_v_blocks_gallery_slider_with_popup_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_gallery_slider_with_popup_block_path_idx" ON "_live_v_blocks_gallery_slider_with_popup_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_benefit_sections_block_order_idx" ON "_live_v_blocks_benefit_sections_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_benefit_sections_block_parent_id_idx" ON "_live_v_blocks_benefit_sections_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_benefit_sections_block_path_idx" ON "_live_v_blocks_benefit_sections_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_intro_pink_text_with_content_block_order_idx" ON "_live_v_blocks_intro_pink_text_with_content_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_intro_pink_text_with_content_block_parent_id_idx" ON "_live_v_blocks_intro_pink_text_with_content_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_intro_pink_text_with_content_block_path_idx" ON "_live_v_blocks_intro_pink_text_with_content_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_work_network_section_block_order_idx" ON "_live_v_blocks_work_network_section_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_work_network_section_block_parent_id_idx" ON "_live_v_blocks_work_network_section_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_work_network_section_block_path_idx" ON "_live_v_blocks_work_network_section_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_health_care_hospitals_block_order_idx" ON "_live_v_blocks_health_care_hospitals_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_health_care_hospitals_block_parent_id_idx" ON "_live_v_blocks_health_care_hospitals_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_health_care_hospitals_block_path_idx" ON "_live_v_blocks_health_care_hospitals_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_restaurants_block_sections_points_locations_order_idx" ON "_live_v_blocks_restaurants_block_sections_points_locations" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_restaurants_block_sections_points_locations_parent_id_idx" ON "_live_v_blocks_restaurants_block_sections_points_locations" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_restaurants_block_sections_points_order_idx" ON "_live_v_blocks_restaurants_block_sections_points" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_restaurants_block_sections_points_parent_id_idx" ON "_live_v_blocks_restaurants_block_sections_points" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_restaurants_block_sections_order_idx" ON "_live_v_blocks_restaurants_block_sections" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_restaurants_block_sections_parent_id_idx" ON "_live_v_blocks_restaurants_block_sections" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_restaurants_block_order_idx" ON "_live_v_blocks_restaurants_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_restaurants_block_parent_id_idx" ON "_live_v_blocks_restaurants_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_restaurants_block_path_idx" ON "_live_v_blocks_restaurants_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_modal_form_popup_block_order_idx" ON "_live_v_blocks_modal_form_popup_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_modal_form_popup_block_parent_id_idx" ON "_live_v_blocks_modal_form_popup_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_modal_form_popup_block_path_idx" ON "_live_v_blocks_modal_form_popup_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_image_title_block_order_idx" ON "_live_v_blocks_image_title_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_image_title_block_parent_id_idx" ON "_live_v_blocks_image_title_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_image_title_block_path_idx" ON "_live_v_blocks_image_title_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_image_title_block_image_idx" ON "_live_v_blocks_image_title_block" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_info_section_block_points_order_idx" ON "_live_v_blocks_info_section_block_points" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_info_section_block_points_parent_id_idx" ON "_live_v_blocks_info_section_block_points" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_info_section_block_order_idx" ON "_live_v_blocks_info_section_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_info_section_block_parent_id_idx" ON "_live_v_blocks_info_section_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_info_section_block_path_idx" ON "_live_v_blocks_info_section_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_info_section_block_icon_idx" ON "_live_v_blocks_info_section_block" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_table_block_headers_order_idx" ON "_live_v_blocks_table_block_headers" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_table_block_headers_parent_id_idx" ON "_live_v_blocks_table_block_headers" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_table_block_rows_cells_order_idx" ON "_live_v_blocks_table_block_rows_cells" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_table_block_rows_cells_parent_id_idx" ON "_live_v_blocks_table_block_rows_cells" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_table_block_rows_order_idx" ON "_live_v_blocks_table_block_rows" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_table_block_rows_parent_id_idx" ON "_live_v_blocks_table_block_rows" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_table_block_order_idx" ON "_live_v_blocks_table_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_table_block_parent_id_idx" ON "_live_v_blocks_table_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_table_block_path_idx" ON "_live_v_blocks_table_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_category_block_items_locations_order_idx" ON "_live_v_blocks_category_block_items_locations" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_category_block_items_locations_parent_id_idx" ON "_live_v_blocks_category_block_items_locations" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_category_block_items_order_idx" ON "_live_v_blocks_category_block_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_category_block_items_parent_id_idx" ON "_live_v_blocks_category_block_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_category_block_order_idx" ON "_live_v_blocks_category_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_category_block_parent_id_idx" ON "_live_v_blocks_category_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_category_block_path_idx" ON "_live_v_blocks_category_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_llp_block_main_tabs_regions_order_idx" ON "_live_v_blocks_llp_block_main_tabs_regions" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_llp_block_main_tabs_regions_parent_id_idx" ON "_live_v_blocks_llp_block_main_tabs_regions" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_llp_block_main_tabs_regions_hero_image_idx" ON "_live_v_blocks_llp_block_main_tabs_regions" USING btree ("hero_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_llp_block_main_tabs_order_idx" ON "_live_v_blocks_llp_block_main_tabs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_llp_block_main_tabs_parent_id_idx" ON "_live_v_blocks_llp_block_main_tabs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_llp_block_order_idx" ON "_live_v_blocks_llp_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_llp_block_parent_id_idx" ON "_live_v_blocks_llp_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_llp_block_path_idx" ON "_live_v_blocks_llp_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_manifesto_section_block_slider_images_order_idx" ON "_live_v_blocks_manifesto_section_block_slider_images" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_manifesto_section_block_slider_images_parent_id_idx" ON "_live_v_blocks_manifesto_section_block_slider_images" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_manifesto_section_block_slider_images_image_idx" ON "_live_v_blocks_manifesto_section_block_slider_images" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_manifesto_section_block_order_idx" ON "_live_v_blocks_manifesto_section_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_manifesto_section_block_parent_id_idx" ON "_live_v_blocks_manifesto_section_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_manifesto_section_block_path_idx" ON "_live_v_blocks_manifesto_section_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_madras_block_paragraphs_order_idx" ON "_live_v_blocks_metro_madras_block_paragraphs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_madras_block_paragraphs_parent_id_idx" ON "_live_v_blocks_metro_madras_block_paragraphs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_madras_block_features_order_idx" ON "_live_v_blocks_metro_madras_block_features" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_madras_block_features_parent_id_idx" ON "_live_v_blocks_metro_madras_block_features" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_madras_block_features_custom_icon_idx" ON "_live_v_blocks_metro_madras_block_features" USING btree ("custom_icon_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_madras_block_order_idx" ON "_live_v_blocks_metro_madras_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_madras_block_parent_id_idx" ON "_live_v_blocks_metro_madras_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_madras_block_path_idx" ON "_live_v_blocks_metro_madras_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_madras_block_featured_image_idx" ON "_live_v_blocks_metro_madras_block" USING btree ("featured_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_the_details_block_details_order_idx" ON "_live_v_blocks_metro_the_details_block_details" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_the_details_block_details_parent_id_idx" ON "_live_v_blocks_metro_the_details_block_details" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_the_details_block_details_custom_icon_idx" ON "_live_v_blocks_metro_the_details_block_details" USING btree ("custom_icon_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_the_details_block_order_idx" ON "_live_v_blocks_metro_the_details_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_the_details_block_parent_id_idx" ON "_live_v_blocks_metro_the_details_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_the_details_block_path_idx" ON "_live_v_blocks_metro_the_details_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_experience_block_highlights_order_idx" ON "_live_v_blocks_metro_experience_block_highlights" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_experience_block_highlights_parent_id_idx" ON "_live_v_blocks_metro_experience_block_highlights" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_experience_block_order_idx" ON "_live_v_blocks_metro_experience_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_experience_block_parent_id_idx" ON "_live_v_blocks_metro_experience_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_experience_block_path_idx" ON "_live_v_blocks_metro_experience_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_guidelines_block_guidelines_order_idx" ON "_live_v_blocks_metro_guidelines_block_guidelines" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_guidelines_block_guidelines_parent_id_idx" ON "_live_v_blocks_metro_guidelines_block_guidelines" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_guidelines_block_order_idx" ON "_live_v_blocks_metro_guidelines_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_guidelines_block_parent_id_idx" ON "_live_v_blocks_metro_guidelines_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_guidelines_block_path_idx" ON "_live_v_blocks_metro_guidelines_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_registration_block_order_idx" ON "_live_v_blocks_metro_registration_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_registration_block_parent_id_idx" ON "_live_v_blocks_metro_registration_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_registration_block_path_idx" ON "_live_v_blocks_metro_registration_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_metro_registration_block_featured_image_idx" ON "_live_v_blocks_metro_registration_block" USING btree ("featured_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_kite_festival_about_order_idx" ON "_live_v_blocks_kite_festival_about" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_kite_festival_about_parent_id_idx" ON "_live_v_blocks_kite_festival_about" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_kite_festival_about_path_idx" ON "_live_v_blocks_kite_festival_about" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_kite_festival_about_featured_image_idx" ON "_live_v_blocks_kite_festival_about" USING btree ("featured_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_kite_festival_highlights_highlights_list_order_idx" ON "_live_v_blocks_kite_festival_highlights_highlights_list" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_kite_festival_highlights_highlights_list_parent_id_idx" ON "_live_v_blocks_kite_festival_highlights_highlights_list" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_kite_festival_highlights_order_idx" ON "_live_v_blocks_kite_festival_highlights" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_kite_festival_highlights_parent_id_idx" ON "_live_v_blocks_kite_festival_highlights" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_kite_festival_highlights_path_idx" ON "_live_v_blocks_kite_festival_highlights" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_namma_stories_videos_blockssss_order_idx" ON "_live_v_blocks_namma_stories_videos_blockssss" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_namma_stories_videos_blockssss_parent_id_idx" ON "_live_v_blocks_namma_stories_videos_blockssss" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_namma_stories_videos_blockssss_path_idx" ON "_live_v_blocks_namma_stories_videos_blockssss" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_namma_stories_videos_blockssss_winner_thumbnail_idx" ON "_live_v_blocks_namma_stories_videos_blockssss" USING btree ("winner_thumbnail_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_namma_stories_videos_blockssss_runner_up1_thumbnail_idx" ON "_live_v_blocks_namma_stories_videos_blockssss" USING btree ("runner_up1_thumbnail_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_namma_stories_videos_blockssss_runner_up2_thumbnail_idx" ON "_live_v_blocks_namma_stories_videos_blockssss" USING btree ("runner_up2_thumbnail_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_namma_stories_news_article_section_order_idx" ON "_live_v_blocks_namma_stories_news_article_section" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_namma_stories_news_article_section_parent_id_idx" ON "_live_v_blocks_namma_stories_news_article_section" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_namma_stories_news_article_section_path_idx" ON "_live_v_blocks_namma_stories_news_article_section" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_event_closed_notice_block_order_idx" ON "_live_v_blocks_event_closed_notice_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_event_closed_notice_block_parent_id_idx" ON "_live_v_blocks_event_closed_notice_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_event_closed_notice_block_path_idx" ON "_live_v_blocks_event_closed_notice_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_event_closed_notice_block_bg_decoration_image_idx" ON "_live_v_blocks_event_closed_notice_block" USING btree ("bg_decoration_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_car_rally_block_order_idx" ON "_live_v_blocks_car_rally_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_car_rally_block_parent_id_idx" ON "_live_v_blocks_car_rally_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_car_rally_block_path_idx" ON "_live_v_blocks_car_rally_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_car_rally_block_banner_image_idx" ON "_live_v_blocks_car_rally_block" USING btree ("banner_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_namma_stories_gen_z_stage_block_order_idx" ON "_live_v_blocks_namma_stories_gen_z_stage_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_namma_stories_gen_z_stage_block_parent_id_idx" ON "_live_v_blocks_namma_stories_gen_z_stage_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_namma_stories_gen_z_stage_block_path_idx" ON "_live_v_blocks_namma_stories_gen_z_stage_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_why_join_super_chennai_block_order_idx" ON "_live_v_blocks_why_join_super_chennai_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_why_join_super_chennai_block_parent_id_idx" ON "_live_v_blocks_why_join_super_chennai_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_why_join_super_chennai_block_path_idx" ON "_live_v_blocks_why_join_super_chennai_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_how_to_join_timeline_block_order_idx" ON "_live_v_blocks_how_to_join_timeline_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_how_to_join_timeline_block_parent_id_idx" ON "_live_v_blocks_how_to_join_timeline_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_how_to_join_timeline_block_path_idx" ON "_live_v_blocks_how_to_join_timeline_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_contact_sales_form_block_order_idx" ON "_live_v_blocks_contact_sales_form_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_contact_sales_form_block_parent_id_idx" ON "_live_v_blocks_contact_sales_form_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_contact_sales_form_block_path_idx" ON "_live_v_blocks_contact_sales_form_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_contact_sales_form_block_hero_image_idx" ON "_live_v_blocks_contact_sales_form_block" USING btree ("hero_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_super_chennai_quiz_block_order_idx" ON "_live_v_blocks_super_chennai_quiz_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_super_chennai_quiz_block_parent_id_idx" ON "_live_v_blocks_super_chennai_quiz_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_super_chennai_quiz_block_path_idx" ON "_live_v_blocks_super_chennai_quiz_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_super_chennai_quiz_block_banner_image_idx" ON "_live_v_blocks_super_chennai_quiz_block" USING btree ("banner_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_super_chennai_quiz_block_powered_by_logo_idx" ON "_live_v_blocks_super_chennai_quiz_block" USING btree ("powered_by_logo_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_media_highlights_gallery_block_order_idx" ON "_live_v_blocks_media_highlights_gallery_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_media_highlights_gallery_block_parent_id_idx" ON "_live_v_blocks_media_highlights_gallery_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_media_highlights_gallery_block_path_idx" ON "_live_v_blocks_media_highlights_gallery_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_a_i_art_challenge_block_order_idx" ON "_live_v_blocks_a_i_art_challenge_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_a_i_art_challenge_block_parent_id_idx" ON "_live_v_blocks_a_i_art_challenge_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_a_i_art_challenge_block_path_idx" ON "_live_v_blocks_a_i_art_challenge_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_arratai_content_order_idx" ON "_live_v_blocks_arratai_content" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_arratai_content_parent_id_idx" ON "_live_v_blocks_arratai_content" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_arratai_content_path_idx" ON "_live_v_blocks_arratai_content" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_global_search_filters_options_order_idx" ON "_live_v_blocks_global_search_filters_options" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_global_search_filters_options_parent_id_idx" ON "_live_v_blocks_global_search_filters_options" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_global_search_filters_order_idx" ON "_live_v_blocks_global_search_filters" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_global_search_filters_parent_id_idx" ON "_live_v_blocks_global_search_filters" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_global_search_order_idx" ON "_live_v_blocks_global_search" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_global_search_parent_id_idx" ON "_live_v_blocks_global_search" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_global_search_path_idx" ON "_live_v_blocks_global_search" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_popup_banner_order_idx" ON "_live_v_blocks_popup_banner" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_popup_banner_parent_id_idx" ON "_live_v_blocks_popup_banner" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_popup_banner_path_idx" ON "_live_v_blocks_popup_banner" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_popup_banner_popup_image_idx" ON "_live_v_blocks_popup_banner" USING btree ("popup_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_form_popup_order_idx" ON "_live_v_blocks_form_popup" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_form_popup_parent_id_idx" ON "_live_v_blocks_form_popup" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_form_popup_path_idx" ON "_live_v_blocks_form_popup" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_lets_talk_chennai_block_order_idx" ON "_live_v_blocks_lets_talk_chennai_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_lets_talk_chennai_block_parent_id_idx" ON "_live_v_blocks_lets_talk_chennai_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_lets_talk_chennai_block_path_idx" ON "_live_v_blocks_lets_talk_chennai_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_become_a_volunteer_block_order_idx" ON "_live_v_blocks_become_a_volunteer_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_become_a_volunteer_block_parent_id_idx" ON "_live_v_blocks_become_a_volunteer_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_blocks_become_a_volunteer_block_path_idx" ON "_live_v_blocks_become_a_volunteer_block" USING btree ("_path");
  DO $$ BEGIN
   ALTER TABLE "wsc_cols" ADD CONSTRAINT "wsc_cols_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_about_welcome_super_chennai_block_new"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "vis_mis_c" ADD CONSTRAINT "vis_mis_c_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_vision_mission_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "fnd_pts" ADD CONSTRAINT "fnd_pts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_about_foundations_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "wc_tabs" ADD CONSTRAINT "wc_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_about_why_chennai_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "t_info_secs" ADD CONSTRAINT "t_info_secs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_invest_page_border_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "ut_tabs" ADD CONSTRAINT "ut_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_invest_page_tab_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "inv_slides" ADD CONSTRAINT "inv_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_invest_page_slider_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "inn_slides" ADD CONSTRAINT "inn_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_innovate_page_slider_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "info_items" ADD CONSTRAINT "info_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_innovate_info_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "iwc_cb" ADD CONSTRAINT "iwc_cb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_imagewith_content"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "tp_p" ADD CONSTRAINT "tp_p_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_image_without_content_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "tp_cards" ADD CONSTRAINT "tp_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_image_without_content_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "ev_h" ADD CONSTRAINT "ev_h_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_table_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "ev_r" ADD CONSTRAINT "ev_r_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_table_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "in_sld_c" ADD CONSTRAINT "in_sld_c_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_inner_page_slider_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "bs_sec" ADD CONSTRAINT "bs_sec_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_benefit_sections_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "wi_paras" ADD CONSTRAINT "wi_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_intro_pink_text_with_content_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "nc_data" ADD CONSTRAINT "nc_data_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_work_network_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "hch_cat" ADD CONSTRAINT "hch_cat_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_health_care_hospitals_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "ns_videos" ADD CONSTRAINT "ns_videos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_namma_stories_videos_blockssss"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "nsc_epaper_items" ADD CONSTRAINT "nsc_epaper_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_namma_stories_news_article_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "nsc_news_articles" ADD CONSTRAINT "nsc_news_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_namma_stories_news_article_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "genz_col1_paras" ADD CONSTRAINT "genz_col1_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_namma_stories_gen_z_stage_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "genz_col2_paras" ADD CONSTRAINT "genz_col2_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_namma_stories_gen_z_stage_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_benefits_cards" ADD CONSTRAINT "sc_benefits_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_why_join_super_chennai_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_join_steps" ADD CONSTRAINT "sc_join_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_how_to_join_timeline_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_media_gallery" ADD CONSTRAINT "sc_media_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_media_highlights_gallery_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_ai_intro_paras" ADD CONSTRAINT "sc_ai_intro_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_a_i_art_challenge_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_ai_deal_items" ADD CONSTRAINT "sc_ai_deal_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_a_i_art_challenge_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_ai_payoff_items" ADD CONSTRAINT "sc_ai_payoff_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_a_i_art_challenge_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_ai_closing_paras" ADD CONSTRAINT "sc_ai_closing_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_a_i_art_challenge_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_vol_sections" ADD CONSTRAINT "sc_vol_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live_blocks_become_a_volunteer_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_wsc_cols_v" ADD CONSTRAINT "_wsc_cols_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_about_welcome_super_chennai_block_new"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_vis_mis_c_v" ADD CONSTRAINT "_vis_mis_c_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_vision_mission_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_fnd_pts_v" ADD CONSTRAINT "_fnd_pts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_about_foundations_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_wc_tabs_v" ADD CONSTRAINT "_wc_tabs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_about_why_chennai_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_t_info_secs_v" ADD CONSTRAINT "_t_info_secs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_invest_page_border_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_ut_tabs_v" ADD CONSTRAINT "_ut_tabs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_invest_page_tab_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_inv_slides_v" ADD CONSTRAINT "_inv_slides_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_invest_page_slider_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_inn_slides_v" ADD CONSTRAINT "_inn_slides_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_innovate_page_slider_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_info_items_v" ADD CONSTRAINT "_info_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_innovate_info_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_iwc_cb_v" ADD CONSTRAINT "_iwc_cb_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_imagewith_content"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_tp_p_v" ADD CONSTRAINT "_tp_p_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_image_without_content_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_tp_cards_v" ADD CONSTRAINT "_tp_cards_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_image_without_content_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_ev_h_v" ADD CONSTRAINT "_ev_h_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_table_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_ev_r_v" ADD CONSTRAINT "_ev_r_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_table_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_in_sld_c_v" ADD CONSTRAINT "_in_sld_c_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_inner_page_slider_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_bs_sec_v" ADD CONSTRAINT "_bs_sec_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_benefit_sections_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_wi_paras_v" ADD CONSTRAINT "_wi_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_intro_pink_text_with_content_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_nc_data_v" ADD CONSTRAINT "_nc_data_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_work_network_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_hch_cat_v" ADD CONSTRAINT "_hch_cat_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_health_care_hospitals_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_ns_videos_v" ADD CONSTRAINT "_ns_videos_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_namma_stories_videos_blockssss"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_nsc_epaper_items_v" ADD CONSTRAINT "_nsc_epaper_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_namma_stories_news_article_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_nsc_news_articles_v" ADD CONSTRAINT "_nsc_news_articles_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_namma_stories_news_article_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_genz_col1_paras_v" ADD CONSTRAINT "_genz_col1_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_namma_stories_gen_z_stage_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_genz_col2_paras_v" ADD CONSTRAINT "_genz_col2_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_namma_stories_gen_z_stage_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_benefits_cards_v" ADD CONSTRAINT "_sc_benefits_cards_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_why_join_super_chennai_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_join_steps_v" ADD CONSTRAINT "_sc_join_steps_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_how_to_join_timeline_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_media_gallery_v" ADD CONSTRAINT "_sc_media_gallery_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_media_highlights_gallery_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_ai_intro_paras_v" ADD CONSTRAINT "_sc_ai_intro_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_a_i_art_challenge_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_ai_deal_items_v" ADD CONSTRAINT "_sc_ai_deal_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_a_i_art_challenge_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_ai_payoff_items_v" ADD CONSTRAINT "_sc_ai_payoff_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_a_i_art_challenge_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_ai_closing_paras_v" ADD CONSTRAINT "_sc_ai_closing_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_a_i_art_challenge_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_vol_sections_v" ADD CONSTRAINT "_sc_vol_sections_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v_blocks_become_a_volunteer_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_rels" ADD CONSTRAINT "live_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_rels" ADD CONSTRAINT "live_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_rels" ADD CONSTRAINT "live_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_rels" ADD CONSTRAINT "_live_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_rels" ADD CONSTRAINT "_live_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_rels" ADD CONSTRAINT "_live_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  CREATE INDEX IF NOT EXISTS "vis_mis_c_icon_1_idx" ON "vis_mis_c" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "wc_tabs_image_1_idx" ON "wc_tabs" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "t_info_secs_icon_image_1_idx" ON "t_info_secs" USING btree ("icon_image_id");
  CREATE INDEX IF NOT EXISTS "ut_tabs_icon_1_idx" ON "ut_tabs" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "inv_slides_image_1_idx" ON "inv_slides" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "inn_slides_image_1_idx" ON "inn_slides" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "info_items_icon_1_idx" ON "info_items" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "in_sld_c_image_1_idx" ON "in_sld_c" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "bs_items_imgs_1_idx" ON "bs_items" USING btree ("imgs_id");
  CREATE INDEX IF NOT EXISTS "bs_sec_image_1_idx" ON "bs_sec" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "ns_videos_thumbnail_1_idx" ON "ns_videos" USING btree ("thumbnail_id");
  CREATE INDEX IF NOT EXISTS "nsc_epaper_items_thumbnail_1_idx" ON "nsc_epaper_items" USING btree ("thumbnail_id");
  CREATE INDEX IF NOT EXISTS "nsc_epaper_items_popup_image_1_idx" ON "nsc_epaper_items" USING btree ("popup_image_id");
  CREATE INDEX IF NOT EXISTS "nsc_news_articles_thumbnail_1_idx" ON "nsc_news_articles" USING btree ("thumbnail_id");
  CREATE INDEX IF NOT EXISTS "sc_benefits_cards_card_icon_1_idx" ON "sc_benefits_cards" USING btree ("card_icon_id");
  CREATE INDEX IF NOT EXISTS "sc_join_steps_step_icon_1_idx" ON "sc_join_steps" USING btree ("step_icon_id");
  CREATE INDEX IF NOT EXISTS "sc_media_gallery_image_1_idx" ON "sc_media_gallery" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "sc_vol_sections_image_1_idx" ON "sc_vol_sections" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_vis_mis_c_v_icon_1_idx" ON "_vis_mis_c_v" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "_wc_tabs_v_image_1_idx" ON "_wc_tabs_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_t_info_secs_v_icon_image_1_idx" ON "_t_info_secs_v" USING btree ("icon_image_id");
  CREATE INDEX IF NOT EXISTS "_ut_tabs_v_icon_1_idx" ON "_ut_tabs_v" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "_inv_slides_v_image_1_idx" ON "_inv_slides_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_inn_slides_v_image_1_idx" ON "_inn_slides_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_info_items_v_icon_1_idx" ON "_info_items_v" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "_in_sld_c_v_image_1_idx" ON "_in_sld_c_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_bs_items_v_imgs_1_idx" ON "_bs_items_v" USING btree ("imgs_id");
  CREATE INDEX IF NOT EXISTS "_bs_sec_v_image_1_idx" ON "_bs_sec_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_ns_videos_v_thumbnail_1_idx" ON "_ns_videos_v" USING btree ("thumbnail_id");
  CREATE INDEX IF NOT EXISTS "_nsc_epaper_items_v_thumbnail_1_idx" ON "_nsc_epaper_items_v" USING btree ("thumbnail_id");
  CREATE INDEX IF NOT EXISTS "_nsc_epaper_items_v_popup_image_1_idx" ON "_nsc_epaper_items_v" USING btree ("popup_image_id");
  CREATE INDEX IF NOT EXISTS "_nsc_news_articles_v_thumbnail_1_idx" ON "_nsc_news_articles_v" USING btree ("thumbnail_id");
  CREATE INDEX IF NOT EXISTS "_sc_benefits_cards_v_card_icon_1_idx" ON "_sc_benefits_cards_v" USING btree ("card_icon_id");
  CREATE INDEX IF NOT EXISTS "_sc_join_steps_v_step_icon_1_idx" ON "_sc_join_steps_v" USING btree ("step_icon_id");
  CREATE INDEX IF NOT EXISTS "_sc_media_gallery_v_image_1_idx" ON "_sc_media_gallery_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_sc_vol_sections_v_image_1_idx" ON "_sc_vol_sections_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_hero_hero_image_idx" ON "live" USING btree ("hero_image_id");
  CREATE INDEX IF NOT EXISTS "live_rels_pages_id_idx" ON "live_rels" USING btree ("pages_id");
  CREATE INDEX IF NOT EXISTS "live_rels_posts_id_idx" ON "live_rels" USING btree ("posts_id");
  CREATE INDEX IF NOT EXISTS "live_rels_media_id_idx" ON "live_rels" USING btree ("media_id");
  CREATE INDEX IF NOT EXISTS "_live_v_version_hero_version_hero_image_idx" ON "_live_v" USING btree ("version_hero_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_rels_pages_id_idx" ON "_live_v_rels" USING btree ("pages_id");
  CREATE INDEX IF NOT EXISTS "_live_v_rels_posts_id_idx" ON "_live_v_rels" USING btree ("posts_id");
  CREATE INDEX IF NOT EXISTS "_live_v_rels_media_id_idx" ON "_live_v_rels" USING btree ("media_id");
  ALTER TABLE "live" DROP COLUMN IF EXISTS "featured_image_id";
  ALTER TABLE "live_rels" DROP COLUMN IF EXISTS "live_id";
  ALTER TABLE "live_rels" DROP COLUMN IF EXISTS "categories_id";
  ALTER TABLE "live_rels" DROP COLUMN IF EXISTS "users_id";
  ALTER TABLE "_live_v" DROP COLUMN IF EXISTS "version_featured_image_id";
  ALTER TABLE "_live_v_rels" DROP COLUMN IF EXISTS "live_id";
  ALTER TABLE "_live_v_rels" DROP COLUMN IF EXISTS "categories_id";
  ALTER TABLE "_live_v_rels" DROP COLUMN IF EXISTS "users_id";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE IF NOT EXISTS "live_populated_authors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_live_v_version_populated_authors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"name" varchar
  );
  
  ALTER TABLE "pages_blocks_restaurants_block_sections_points_locations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_restaurants_block_sections_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_restaurants_block_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_restaurants_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_modal_form_popup_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "visit_detail_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "visit_detail_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "vol_alt_slides" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "vol_alt_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "inv_r3_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "inv_r3_sec" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "inv_r3_blk" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_restaurants_block_sections_points_locations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_restaurants_block_sections_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_restaurants_block_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_restaurants_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_modal_form_popup_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_visit_detail_items_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_visit_detail_sections_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_vol_alt_slides_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_vol_alt_block_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_inv_r3_items_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_inv_r3_sec_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_inv_r3_blk_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_hero_links_link_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_hero_links_link_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_hero_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_explore_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_explore" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_fun_chennai_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_fun_chennai" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_startup_chennai_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_startup_chennai" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_chennai_investments" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_social_reel_slider_fallback_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_social_reel_slider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_became_a_volunteer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_events_calendar" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_hero_slider_block_slides" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_hero_slider_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_chezquizz_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_chezquizz" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_visitcategory_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_visitcategory" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_zig_zag_content_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_zig_zag_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_volunteer_became_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_main_page_banner" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_intro_text_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_infography_food_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_infography" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_two_column_feature_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_utilities_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_utilities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_content_zone_carousel_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_content_zone_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_live_intror_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_chennai_life_essentials_essentials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_chennai_life_essentials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_investment_category_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_investment_category_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_text_hover_image_section_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_text_hover_image_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_trending_chennai_slider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_second_section_first_column" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_second_section_second_column" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_second_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_cricket_score_block_points_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_cricket_score_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_conclave_super_chennai_block_meta_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_conclave_super_chennai_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_conclave_about_block_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_conclave_about_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_conclave_agenda_block_agenda_items_speakers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_conclave_agenda_block_agenda_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_conclave_agenda_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_conclave_speakers_block_speakers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_conclave_speakers_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_conclave_five_pillars_block_pillars_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_conclave_five_pillars_block_pillars" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_conclave_five_pillars_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_conclave_cta_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_conclave_partners_block_partners" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_conclave_partners_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_conclave_gallery_block_gallery_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_conclave_gallery_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_inner_page_hero_banner_block_breadcrumbs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_inner_page_hero_banner_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_faq_section_block_faq_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_faq_section_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_about_intro_block_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_about_intro_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_about_welcome_super_chennai_block_new" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_vision_mission_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_about_foundations_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_about_namma_chennai_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_about_why_chennai_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_invest_page_border_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_invest_page_tab_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_invest_page_slider_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_innovate_page_slider_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_innovate_info_section_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_imagewith_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_image_without_content_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_table_section_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_inner_page_slider_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_gallery_slider_with_popup_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_benefit_sections_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_intro_pink_text_with_content_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_work_network_section_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_health_care_hospitals_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_restaurants_block_sections_points_locations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_restaurants_block_sections_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_restaurants_block_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_restaurants_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_modal_form_popup_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_image_title_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_info_section_block_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_info_section_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_table_block_headers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_table_block_rows_cells" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_table_block_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_table_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_category_block_items_locations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_category_block_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_category_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_llp_block_main_tabs_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_llp_block_main_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_llp_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_manifesto_section_block_slider_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_manifesto_section_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_metro_madras_block_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_metro_madras_block_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_metro_madras_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_metro_the_details_block_details" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_metro_the_details_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_metro_experience_block_highlights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_metro_experience_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_metro_guidelines_block_guidelines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_metro_guidelines_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_metro_registration_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_kite_festival_about" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_kite_festival_highlights_highlights_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_kite_festival_highlights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_namma_stories_videos_blockssss" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_namma_stories_news_article_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_event_closed_notice_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_car_rally_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_namma_stories_gen_z_stage_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_why_join_super_chennai_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_how_to_join_timeline_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_contact_sales_form_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_super_chennai_quiz_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_media_highlights_gallery_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_a_i_art_challenge_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_arratai_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_global_search_filters_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_global_search_filters" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_global_search" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_popup_banner" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_form_popup" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_lets_talk_chennai_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "live_blocks_become_a_volunteer_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_version_hero_links_link_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_version_hero_links_link_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_version_hero_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_explore_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_explore" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_fun_chennai_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_fun_chennai" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_startup_chennai_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_startup_chennai" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_chennai_investments" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_social_reel_slider_fallback_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_social_reel_slider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_became_a_volunteer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_events_calendar" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_hero_slider_block_slides" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_hero_slider_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_chezquizz_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_chezquizz" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_visitcategory_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_visitcategory" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_zig_zag_content_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_zig_zag_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_volunteer_became_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_main_page_banner" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_intro_text_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_infography_food_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_infography" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_two_column_feature_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_utilities_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_utilities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_content_zone_carousel_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_content_zone_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_live_intror_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_chennai_life_essentials_essentials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_chennai_life_essentials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_investment_category_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_investment_category_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_text_hover_image_section_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_text_hover_image_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_trending_chennai_slider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_second_section_first_column" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_second_section_second_column" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_second_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_cricket_score_block_points_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_cricket_score_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_conclave_super_chennai_block_meta_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_conclave_super_chennai_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_conclave_about_block_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_conclave_about_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_conclave_agenda_block_agenda_items_speakers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_conclave_agenda_block_agenda_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_conclave_agenda_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_conclave_speakers_block_speakers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_conclave_speakers_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_conclave_five_pillars_block_pillars_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_conclave_five_pillars_block_pillars" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_conclave_five_pillars_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_conclave_cta_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_conclave_partners_block_partners" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_conclave_partners_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_conclave_gallery_block_gallery_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_conclave_gallery_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_inner_page_hero_banner_block_breadcrumbs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_inner_page_hero_banner_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_faq_section_block_faq_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_faq_section_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_about_intro_block_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_about_intro_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_about_welcome_super_chennai_block_new" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_vision_mission_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_about_foundations_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_about_namma_chennai_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_about_why_chennai_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_invest_page_border_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_invest_page_tab_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_invest_page_slider_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_innovate_page_slider_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_innovate_info_section_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_imagewith_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_image_without_content_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_table_section_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_inner_page_slider_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_gallery_slider_with_popup_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_benefit_sections_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_intro_pink_text_with_content_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_work_network_section_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_health_care_hospitals_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_restaurants_block_sections_points_locations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_restaurants_block_sections_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_restaurants_block_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_restaurants_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_modal_form_popup_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_image_title_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_info_section_block_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_info_section_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_table_block_headers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_table_block_rows_cells" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_table_block_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_table_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_category_block_items_locations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_category_block_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_category_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_llp_block_main_tabs_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_llp_block_main_tabs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_llp_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_manifesto_section_block_slider_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_manifesto_section_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_metro_madras_block_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_metro_madras_block_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_metro_madras_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_metro_the_details_block_details" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_metro_the_details_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_metro_experience_block_highlights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_metro_experience_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_metro_guidelines_block_guidelines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_metro_guidelines_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_metro_registration_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_kite_festival_about" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_kite_festival_highlights_highlights_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_kite_festival_highlights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_namma_stories_videos_blockssss" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_namma_stories_news_article_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_event_closed_notice_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_car_rally_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_namma_stories_gen_z_stage_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_why_join_super_chennai_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_how_to_join_timeline_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_contact_sales_form_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_super_chennai_quiz_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_media_highlights_gallery_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_a_i_art_challenge_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_arratai_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_global_search_filters_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_global_search_filters" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_global_search" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_popup_banner" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_form_popup" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_lets_talk_chennai_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_live_v_blocks_become_a_volunteer_block" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_restaurants_block_sections_points_locations" CASCADE;
  DROP TABLE "pages_blocks_restaurants_block_sections_points" CASCADE;
  DROP TABLE "pages_blocks_restaurants_block_sections" CASCADE;
  DROP TABLE "pages_blocks_restaurants_block" CASCADE;
  DROP TABLE "pages_blocks_modal_form_popup_block" CASCADE;
  DROP TABLE "visit_detail_items" CASCADE;
  DROP TABLE "visit_detail_sections" CASCADE;
  DROP TABLE "vol_alt_slides" CASCADE;
  DROP TABLE "vol_alt_block" CASCADE;
  DROP TABLE "inv_r3_items" CASCADE;
  DROP TABLE "inv_r3_sec" CASCADE;
  DROP TABLE "inv_r3_blk" CASCADE;
  DROP TABLE "_pages_v_blocks_restaurants_block_sections_points_locations" CASCADE;
  DROP TABLE "_pages_v_blocks_restaurants_block_sections_points" CASCADE;
  DROP TABLE "_pages_v_blocks_restaurants_block_sections" CASCADE;
  DROP TABLE "_pages_v_blocks_restaurants_block" CASCADE;
  DROP TABLE "_pages_v_blocks_modal_form_popup_block" CASCADE;
  DROP TABLE "_visit_detail_items_v" CASCADE;
  DROP TABLE "_visit_detail_sections_v" CASCADE;
  DROP TABLE "_vol_alt_slides_v" CASCADE;
  DROP TABLE "_vol_alt_block_v" CASCADE;
  DROP TABLE "_inv_r3_items_v" CASCADE;
  DROP TABLE "_inv_r3_sec_v" CASCADE;
  DROP TABLE "_inv_r3_blk_v" CASCADE;
  DROP TABLE "live_hero_links_link_content" CASCADE;
  DROP TABLE "live_hero_links_link_gallery" CASCADE;
  DROP TABLE "live_hero_links" CASCADE;
  DROP TABLE "live_blocks_explore_cards" CASCADE;
  DROP TABLE "live_blocks_explore" CASCADE;
  DROP TABLE "live_blocks_fun_chennai_cards" CASCADE;
  DROP TABLE "live_blocks_fun_chennai" CASCADE;
  DROP TABLE "live_blocks_startup_chennai_images" CASCADE;
  DROP TABLE "live_blocks_startup_chennai" CASCADE;
  DROP TABLE "live_blocks_chennai_investments" CASCADE;
  DROP TABLE "live_blocks_social_reel_slider_fallback_images" CASCADE;
  DROP TABLE "live_blocks_social_reel_slider" CASCADE;
  DROP TABLE "live_blocks_became_a_volunteer" CASCADE;
  DROP TABLE "live_blocks_events_calendar" CASCADE;
  DROP TABLE "live_blocks_hero_slider_block_slides" CASCADE;
  DROP TABLE "live_blocks_hero_slider_block" CASCADE;
  DROP TABLE "live_blocks_chezquizz_paragraphs" CASCADE;
  DROP TABLE "live_blocks_chezquizz" CASCADE;
  DROP TABLE "live_blocks_visitcategory_items" CASCADE;
  DROP TABLE "live_blocks_visitcategory" CASCADE;
  DROP TABLE "live_blocks_zig_zag_content_sections" CASCADE;
  DROP TABLE "live_blocks_zig_zag_content" CASCADE;
  DROP TABLE "live_blocks_volunteer_became_section" CASCADE;
  DROP TABLE "live_blocks_main_page_banner" CASCADE;
  DROP TABLE "live_blocks_intro_text_block" CASCADE;
  DROP TABLE "live_blocks_infography_food_items" CASCADE;
  DROP TABLE "live_blocks_infography" CASCADE;
  DROP TABLE "live_blocks_two_column_feature_block" CASCADE;
  DROP TABLE "live_blocks_utilities_tabs" CASCADE;
  DROP TABLE "live_blocks_utilities" CASCADE;
  DROP TABLE "live_blocks_content_zone_carousel_cards" CASCADE;
  DROP TABLE "live_blocks_content_zone_carousel" CASCADE;
  DROP TABLE "live_blocks_live_intror_section" CASCADE;
  DROP TABLE "live_blocks_chennai_life_essentials_essentials" CASCADE;
  DROP TABLE "live_blocks_chennai_life_essentials" CASCADE;
  DROP TABLE "live_blocks_investment_category_list_items" CASCADE;
  DROP TABLE "live_blocks_investment_category_list" CASCADE;
  DROP TABLE "live_blocks_text_hover_image_section_items" CASCADE;
  DROP TABLE "live_blocks_text_hover_image_section" CASCADE;
  DROP TABLE "live_blocks_trending_chennai_slider" CASCADE;
  DROP TABLE "live_blocks_second_section_first_column" CASCADE;
  DROP TABLE "live_blocks_second_section_second_column" CASCADE;
  DROP TABLE "live_blocks_second_section" CASCADE;
  DROP TABLE "live_blocks_cricket_score_block_points_table" CASCADE;
  DROP TABLE "live_blocks_cricket_score_block" CASCADE;
  DROP TABLE "live_blocks_conclave_super_chennai_block_meta_items" CASCADE;
  DROP TABLE "live_blocks_conclave_super_chennai_block" CASCADE;
  DROP TABLE "live_blocks_conclave_about_block_paragraphs" CASCADE;
  DROP TABLE "live_blocks_conclave_about_block" CASCADE;
  DROP TABLE "live_blocks_conclave_agenda_block_agenda_items_speakers" CASCADE;
  DROP TABLE "live_blocks_conclave_agenda_block_agenda_items" CASCADE;
  DROP TABLE "live_blocks_conclave_agenda_block" CASCADE;
  DROP TABLE "live_blocks_conclave_speakers_block_speakers" CASCADE;
  DROP TABLE "live_blocks_conclave_speakers_block" CASCADE;
  DROP TABLE "live_blocks_conclave_five_pillars_block_pillars_paragraphs" CASCADE;
  DROP TABLE "live_blocks_conclave_five_pillars_block_pillars" CASCADE;
  DROP TABLE "live_blocks_conclave_five_pillars_block" CASCADE;
  DROP TABLE "live_blocks_conclave_cta_block" CASCADE;
  DROP TABLE "live_blocks_conclave_partners_block_partners" CASCADE;
  DROP TABLE "live_blocks_conclave_partners_block" CASCADE;
  DROP TABLE "live_blocks_conclave_gallery_block_gallery_items" CASCADE;
  DROP TABLE "live_blocks_conclave_gallery_block" CASCADE;
  DROP TABLE "live_blocks_inner_page_hero_banner_block_breadcrumbs" CASCADE;
  DROP TABLE "live_blocks_inner_page_hero_banner_block" CASCADE;
  DROP TABLE "live_blocks_faq_section_block_faq_list" CASCADE;
  DROP TABLE "live_blocks_faq_section_block" CASCADE;
  DROP TABLE "live_blocks_about_intro_block_paragraphs" CASCADE;
  DROP TABLE "live_blocks_about_intro_block" CASCADE;
  DROP TABLE "live_blocks_about_welcome_super_chennai_block_new" CASCADE;
  DROP TABLE "live_blocks_vision_mission_block" CASCADE;
  DROP TABLE "live_blocks_about_foundations_block" CASCADE;
  DROP TABLE "live_blocks_about_namma_chennai_block" CASCADE;
  DROP TABLE "live_blocks_about_why_chennai_block" CASCADE;
  DROP TABLE "live_blocks_invest_page_border_section" CASCADE;
  DROP TABLE "live_blocks_invest_page_tab_block" CASCADE;
  DROP TABLE "live_blocks_invest_page_slider_block" CASCADE;
  DROP TABLE "live_blocks_innovate_page_slider_block" CASCADE;
  DROP TABLE "live_blocks_innovate_info_section_block" CASCADE;
  DROP TABLE "live_blocks_imagewith_content" CASCADE;
  DROP TABLE "live_blocks_image_without_content_block" CASCADE;
  DROP TABLE "live_blocks_table_section_block" CASCADE;
  DROP TABLE "live_blocks_inner_page_slider_block" CASCADE;
  DROP TABLE "live_blocks_gallery_slider_with_popup_block" CASCADE;
  DROP TABLE "live_blocks_benefit_sections_block" CASCADE;
  DROP TABLE "live_blocks_intro_pink_text_with_content_block" CASCADE;
  DROP TABLE "live_blocks_work_network_section_block" CASCADE;
  DROP TABLE "live_blocks_health_care_hospitals_block" CASCADE;
  DROP TABLE "live_blocks_restaurants_block_sections_points_locations" CASCADE;
  DROP TABLE "live_blocks_restaurants_block_sections_points" CASCADE;
  DROP TABLE "live_blocks_restaurants_block_sections" CASCADE;
  DROP TABLE "live_blocks_restaurants_block" CASCADE;
  DROP TABLE "live_blocks_modal_form_popup_block" CASCADE;
  DROP TABLE "live_blocks_image_title_block" CASCADE;
  DROP TABLE "live_blocks_info_section_block_points" CASCADE;
  DROP TABLE "live_blocks_info_section_block" CASCADE;
  DROP TABLE "live_blocks_table_block_headers" CASCADE;
  DROP TABLE "live_blocks_table_block_rows_cells" CASCADE;
  DROP TABLE "live_blocks_table_block_rows" CASCADE;
  DROP TABLE "live_blocks_table_block" CASCADE;
  DROP TABLE "live_blocks_category_block_items_locations" CASCADE;
  DROP TABLE "live_blocks_category_block_items" CASCADE;
  DROP TABLE "live_blocks_category_block" CASCADE;
  DROP TABLE "live_blocks_llp_block_main_tabs_regions" CASCADE;
  DROP TABLE "live_blocks_llp_block_main_tabs" CASCADE;
  DROP TABLE "live_blocks_llp_block" CASCADE;
  DROP TABLE "live_blocks_manifesto_section_block_slider_images" CASCADE;
  DROP TABLE "live_blocks_manifesto_section_block" CASCADE;
  DROP TABLE "live_blocks_metro_madras_block_paragraphs" CASCADE;
  DROP TABLE "live_blocks_metro_madras_block_features" CASCADE;
  DROP TABLE "live_blocks_metro_madras_block" CASCADE;
  DROP TABLE "live_blocks_metro_the_details_block_details" CASCADE;
  DROP TABLE "live_blocks_metro_the_details_block" CASCADE;
  DROP TABLE "live_blocks_metro_experience_block_highlights" CASCADE;
  DROP TABLE "live_blocks_metro_experience_block" CASCADE;
  DROP TABLE "live_blocks_metro_guidelines_block_guidelines" CASCADE;
  DROP TABLE "live_blocks_metro_guidelines_block" CASCADE;
  DROP TABLE "live_blocks_metro_registration_block" CASCADE;
  DROP TABLE "live_blocks_kite_festival_about" CASCADE;
  DROP TABLE "live_blocks_kite_festival_highlights_highlights_list" CASCADE;
  DROP TABLE "live_blocks_kite_festival_highlights" CASCADE;
  DROP TABLE "live_blocks_namma_stories_videos_blockssss" CASCADE;
  DROP TABLE "live_blocks_namma_stories_news_article_section" CASCADE;
  DROP TABLE "live_blocks_event_closed_notice_block" CASCADE;
  DROP TABLE "live_blocks_car_rally_block" CASCADE;
  DROP TABLE "live_blocks_namma_stories_gen_z_stage_block" CASCADE;
  DROP TABLE "live_blocks_why_join_super_chennai_block" CASCADE;
  DROP TABLE "live_blocks_how_to_join_timeline_block" CASCADE;
  DROP TABLE "live_blocks_contact_sales_form_block" CASCADE;
  DROP TABLE "live_blocks_super_chennai_quiz_block" CASCADE;
  DROP TABLE "live_blocks_media_highlights_gallery_block" CASCADE;
  DROP TABLE "live_blocks_a_i_art_challenge_block" CASCADE;
  DROP TABLE "live_blocks_arratai_content" CASCADE;
  DROP TABLE "live_blocks_global_search_filters_options" CASCADE;
  DROP TABLE "live_blocks_global_search_filters" CASCADE;
  DROP TABLE "live_blocks_global_search" CASCADE;
  DROP TABLE "live_blocks_popup_banner" CASCADE;
  DROP TABLE "live_blocks_form_popup" CASCADE;
  DROP TABLE "live_blocks_lets_talk_chennai_block" CASCADE;
  DROP TABLE "live_blocks_become_a_volunteer_block" CASCADE;
  DROP TABLE "_live_v_version_hero_links_link_content" CASCADE;
  DROP TABLE "_live_v_version_hero_links_link_gallery" CASCADE;
  DROP TABLE "_live_v_version_hero_links" CASCADE;
  DROP TABLE "_live_v_blocks_explore_cards" CASCADE;
  DROP TABLE "_live_v_blocks_explore" CASCADE;
  DROP TABLE "_live_v_blocks_fun_chennai_cards" CASCADE;
  DROP TABLE "_live_v_blocks_fun_chennai" CASCADE;
  DROP TABLE "_live_v_blocks_startup_chennai_images" CASCADE;
  DROP TABLE "_live_v_blocks_startup_chennai" CASCADE;
  DROP TABLE "_live_v_blocks_chennai_investments" CASCADE;
  DROP TABLE "_live_v_blocks_social_reel_slider_fallback_images" CASCADE;
  DROP TABLE "_live_v_blocks_social_reel_slider" CASCADE;
  DROP TABLE "_live_v_blocks_became_a_volunteer" CASCADE;
  DROP TABLE "_live_v_blocks_events_calendar" CASCADE;
  DROP TABLE "_live_v_blocks_hero_slider_block_slides" CASCADE;
  DROP TABLE "_live_v_blocks_hero_slider_block" CASCADE;
  DROP TABLE "_live_v_blocks_chezquizz_paragraphs" CASCADE;
  DROP TABLE "_live_v_blocks_chezquizz" CASCADE;
  DROP TABLE "_live_v_blocks_visitcategory_items" CASCADE;
  DROP TABLE "_live_v_blocks_visitcategory" CASCADE;
  DROP TABLE "_live_v_blocks_zig_zag_content_sections" CASCADE;
  DROP TABLE "_live_v_blocks_zig_zag_content" CASCADE;
  DROP TABLE "_live_v_blocks_volunteer_became_section" CASCADE;
  DROP TABLE "_live_v_blocks_main_page_banner" CASCADE;
  DROP TABLE "_live_v_blocks_intro_text_block" CASCADE;
  DROP TABLE "_live_v_blocks_infography_food_items" CASCADE;
  DROP TABLE "_live_v_blocks_infography" CASCADE;
  DROP TABLE "_live_v_blocks_two_column_feature_block" CASCADE;
  DROP TABLE "_live_v_blocks_utilities_tabs" CASCADE;
  DROP TABLE "_live_v_blocks_utilities" CASCADE;
  DROP TABLE "_live_v_blocks_content_zone_carousel_cards" CASCADE;
  DROP TABLE "_live_v_blocks_content_zone_carousel" CASCADE;
  DROP TABLE "_live_v_blocks_live_intror_section" CASCADE;
  DROP TABLE "_live_v_blocks_chennai_life_essentials_essentials" CASCADE;
  DROP TABLE "_live_v_blocks_chennai_life_essentials" CASCADE;
  DROP TABLE "_live_v_blocks_investment_category_list_items" CASCADE;
  DROP TABLE "_live_v_blocks_investment_category_list" CASCADE;
  DROP TABLE "_live_v_blocks_text_hover_image_section_items" CASCADE;
  DROP TABLE "_live_v_blocks_text_hover_image_section" CASCADE;
  DROP TABLE "_live_v_blocks_trending_chennai_slider" CASCADE;
  DROP TABLE "_live_v_blocks_second_section_first_column" CASCADE;
  DROP TABLE "_live_v_blocks_second_section_second_column" CASCADE;
  DROP TABLE "_live_v_blocks_second_section" CASCADE;
  DROP TABLE "_live_v_blocks_cricket_score_block_points_table" CASCADE;
  DROP TABLE "_live_v_blocks_cricket_score_block" CASCADE;
  DROP TABLE "_live_v_blocks_conclave_super_chennai_block_meta_items" CASCADE;
  DROP TABLE "_live_v_blocks_conclave_super_chennai_block" CASCADE;
  DROP TABLE "_live_v_blocks_conclave_about_block_paragraphs" CASCADE;
  DROP TABLE "_live_v_blocks_conclave_about_block" CASCADE;
  DROP TABLE "_live_v_blocks_conclave_agenda_block_agenda_items_speakers" CASCADE;
  DROP TABLE "_live_v_blocks_conclave_agenda_block_agenda_items" CASCADE;
  DROP TABLE "_live_v_blocks_conclave_agenda_block" CASCADE;
  DROP TABLE "_live_v_blocks_conclave_speakers_block_speakers" CASCADE;
  DROP TABLE "_live_v_blocks_conclave_speakers_block" CASCADE;
  DROP TABLE "_live_v_blocks_conclave_five_pillars_block_pillars_paragraphs" CASCADE;
  DROP TABLE "_live_v_blocks_conclave_five_pillars_block_pillars" CASCADE;
  DROP TABLE "_live_v_blocks_conclave_five_pillars_block" CASCADE;
  DROP TABLE "_live_v_blocks_conclave_cta_block" CASCADE;
  DROP TABLE "_live_v_blocks_conclave_partners_block_partners" CASCADE;
  DROP TABLE "_live_v_blocks_conclave_partners_block" CASCADE;
  DROP TABLE "_live_v_blocks_conclave_gallery_block_gallery_items" CASCADE;
  DROP TABLE "_live_v_blocks_conclave_gallery_block" CASCADE;
  DROP TABLE "_live_v_blocks_inner_page_hero_banner_block_breadcrumbs" CASCADE;
  DROP TABLE "_live_v_blocks_inner_page_hero_banner_block" CASCADE;
  DROP TABLE "_live_v_blocks_faq_section_block_faq_list" CASCADE;
  DROP TABLE "_live_v_blocks_faq_section_block" CASCADE;
  DROP TABLE "_live_v_blocks_about_intro_block_paragraphs" CASCADE;
  DROP TABLE "_live_v_blocks_about_intro_block" CASCADE;
  DROP TABLE "_live_v_blocks_about_welcome_super_chennai_block_new" CASCADE;
  DROP TABLE "_live_v_blocks_vision_mission_block" CASCADE;
  DROP TABLE "_live_v_blocks_about_foundations_block" CASCADE;
  DROP TABLE "_live_v_blocks_about_namma_chennai_block" CASCADE;
  DROP TABLE "_live_v_blocks_about_why_chennai_block" CASCADE;
  DROP TABLE "_live_v_blocks_invest_page_border_section" CASCADE;
  DROP TABLE "_live_v_blocks_invest_page_tab_block" CASCADE;
  DROP TABLE "_live_v_blocks_invest_page_slider_block" CASCADE;
  DROP TABLE "_live_v_blocks_innovate_page_slider_block" CASCADE;
  DROP TABLE "_live_v_blocks_innovate_info_section_block" CASCADE;
  DROP TABLE "_live_v_blocks_imagewith_content" CASCADE;
  DROP TABLE "_live_v_blocks_image_without_content_block" CASCADE;
  DROP TABLE "_live_v_blocks_table_section_block" CASCADE;
  DROP TABLE "_live_v_blocks_inner_page_slider_block" CASCADE;
  DROP TABLE "_live_v_blocks_gallery_slider_with_popup_block" CASCADE;
  DROP TABLE "_live_v_blocks_benefit_sections_block" CASCADE;
  DROP TABLE "_live_v_blocks_intro_pink_text_with_content_block" CASCADE;
  DROP TABLE "_live_v_blocks_work_network_section_block" CASCADE;
  DROP TABLE "_live_v_blocks_health_care_hospitals_block" CASCADE;
  DROP TABLE "_live_v_blocks_restaurants_block_sections_points_locations" CASCADE;
  DROP TABLE "_live_v_blocks_restaurants_block_sections_points" CASCADE;
  DROP TABLE "_live_v_blocks_restaurants_block_sections" CASCADE;
  DROP TABLE "_live_v_blocks_restaurants_block" CASCADE;
  DROP TABLE "_live_v_blocks_modal_form_popup_block" CASCADE;
  DROP TABLE "_live_v_blocks_image_title_block" CASCADE;
  DROP TABLE "_live_v_blocks_info_section_block_points" CASCADE;
  DROP TABLE "_live_v_blocks_info_section_block" CASCADE;
  DROP TABLE "_live_v_blocks_table_block_headers" CASCADE;
  DROP TABLE "_live_v_blocks_table_block_rows_cells" CASCADE;
  DROP TABLE "_live_v_blocks_table_block_rows" CASCADE;
  DROP TABLE "_live_v_blocks_table_block" CASCADE;
  DROP TABLE "_live_v_blocks_category_block_items_locations" CASCADE;
  DROP TABLE "_live_v_blocks_category_block_items" CASCADE;
  DROP TABLE "_live_v_blocks_category_block" CASCADE;
  DROP TABLE "_live_v_blocks_llp_block_main_tabs_regions" CASCADE;
  DROP TABLE "_live_v_blocks_llp_block_main_tabs" CASCADE;
  DROP TABLE "_live_v_blocks_llp_block" CASCADE;
  DROP TABLE "_live_v_blocks_manifesto_section_block_slider_images" CASCADE;
  DROP TABLE "_live_v_blocks_manifesto_section_block" CASCADE;
  DROP TABLE "_live_v_blocks_metro_madras_block_paragraphs" CASCADE;
  DROP TABLE "_live_v_blocks_metro_madras_block_features" CASCADE;
  DROP TABLE "_live_v_blocks_metro_madras_block" CASCADE;
  DROP TABLE "_live_v_blocks_metro_the_details_block_details" CASCADE;
  DROP TABLE "_live_v_blocks_metro_the_details_block" CASCADE;
  DROP TABLE "_live_v_blocks_metro_experience_block_highlights" CASCADE;
  DROP TABLE "_live_v_blocks_metro_experience_block" CASCADE;
  DROP TABLE "_live_v_blocks_metro_guidelines_block_guidelines" CASCADE;
  DROP TABLE "_live_v_blocks_metro_guidelines_block" CASCADE;
  DROP TABLE "_live_v_blocks_metro_registration_block" CASCADE;
  DROP TABLE "_live_v_blocks_kite_festival_about" CASCADE;
  DROP TABLE "_live_v_blocks_kite_festival_highlights_highlights_list" CASCADE;
  DROP TABLE "_live_v_blocks_kite_festival_highlights" CASCADE;
  DROP TABLE "_live_v_blocks_namma_stories_videos_blockssss" CASCADE;
  DROP TABLE "_live_v_blocks_namma_stories_news_article_section" CASCADE;
  DROP TABLE "_live_v_blocks_event_closed_notice_block" CASCADE;
  DROP TABLE "_live_v_blocks_car_rally_block" CASCADE;
  DROP TABLE "_live_v_blocks_namma_stories_gen_z_stage_block" CASCADE;
  DROP TABLE "_live_v_blocks_why_join_super_chennai_block" CASCADE;
  DROP TABLE "_live_v_blocks_how_to_join_timeline_block" CASCADE;
  DROP TABLE "_live_v_blocks_contact_sales_form_block" CASCADE;
  DROP TABLE "_live_v_blocks_super_chennai_quiz_block" CASCADE;
  DROP TABLE "_live_v_blocks_media_highlights_gallery_block" CASCADE;
  DROP TABLE "_live_v_blocks_a_i_art_challenge_block" CASCADE;
  DROP TABLE "_live_v_blocks_arratai_content" CASCADE;
  DROP TABLE "_live_v_blocks_global_search_filters_options" CASCADE;
  DROP TABLE "_live_v_blocks_global_search_filters" CASCADE;
  DROP TABLE "_live_v_blocks_global_search" CASCADE;
  DROP TABLE "_live_v_blocks_popup_banner" CASCADE;
  DROP TABLE "_live_v_blocks_form_popup" CASCADE;
  DROP TABLE "_live_v_blocks_lets_talk_chennai_block" CASCADE;
  DROP TABLE "_live_v_blocks_become_a_volunteer_block" CASCADE;
  ALTER TABLE "wsc_cols" DROP CONSTRAINT "wsc_cols_parent_id_fk";
  
  ALTER TABLE "vis_mis_c" DROP CONSTRAINT "vis_mis_c_parent_id_fk";
  
  ALTER TABLE "fnd_pts" DROP CONSTRAINT "fnd_pts_parent_id_fk";
  
  ALTER TABLE "wc_tabs" DROP CONSTRAINT "wc_tabs_parent_id_fk";
  
  ALTER TABLE "t_info_secs" DROP CONSTRAINT "t_info_secs_parent_id_fk";
  
  ALTER TABLE "ut_tabs" DROP CONSTRAINT "ut_tabs_parent_id_fk";
  
  ALTER TABLE "inv_slides" DROP CONSTRAINT "inv_slides_parent_id_fk";
  
  ALTER TABLE "inn_slides" DROP CONSTRAINT "inn_slides_parent_id_fk";
  
  ALTER TABLE "info_items" DROP CONSTRAINT "info_items_parent_id_fk";
  
  ALTER TABLE "iwc_cb" DROP CONSTRAINT "iwc_cb_parent_id_fk";
  
  ALTER TABLE "tp_p" DROP CONSTRAINT "tp_p_parent_id_fk";
  
  ALTER TABLE "tp_cards" DROP CONSTRAINT "tp_cards_parent_id_fk";
  
  ALTER TABLE "ev_h" DROP CONSTRAINT "ev_h_parent_id_fk";
  
  ALTER TABLE "ev_r" DROP CONSTRAINT "ev_r_parent_id_fk";
  
  ALTER TABLE "in_sld_c" DROP CONSTRAINT "in_sld_c_parent_id_fk";
  
  ALTER TABLE "bs_sec" DROP CONSTRAINT "bs_sec_parent_id_fk";
  
  ALTER TABLE "wi_paras" DROP CONSTRAINT "wi_paras_parent_id_fk";
  
  ALTER TABLE "nc_data" DROP CONSTRAINT "nc_data_parent_id_fk";
  
  ALTER TABLE "hch_cat" DROP CONSTRAINT "hch_cat_parent_id_fk";
  
  ALTER TABLE "ns_videos" DROP CONSTRAINT "ns_videos_parent_id_fk";
  
  ALTER TABLE "nsc_epaper_items" DROP CONSTRAINT "nsc_epaper_items_parent_id_fk";
  
  ALTER TABLE "nsc_news_articles" DROP CONSTRAINT "nsc_news_articles_parent_id_fk";
  
  ALTER TABLE "genz_col1_paras" DROP CONSTRAINT "genz_col1_paras_parent_id_fk";
  
  ALTER TABLE "genz_col2_paras" DROP CONSTRAINT "genz_col2_paras_parent_id_fk";
  
  ALTER TABLE "sc_benefits_cards" DROP CONSTRAINT "sc_benefits_cards_parent_id_fk";
  
  ALTER TABLE "sc_join_steps" DROP CONSTRAINT "sc_join_steps_parent_id_fk";
  
  ALTER TABLE "sc_media_gallery" DROP CONSTRAINT "sc_media_gallery_parent_id_fk";
  
  ALTER TABLE "sc_ai_intro_paras" DROP CONSTRAINT "sc_ai_intro_paras_parent_id_fk";
  
  ALTER TABLE "sc_ai_deal_items" DROP CONSTRAINT "sc_ai_deal_items_parent_id_fk";
  
  ALTER TABLE "sc_ai_payoff_items" DROP CONSTRAINT "sc_ai_payoff_items_parent_id_fk";
  
  ALTER TABLE "sc_ai_closing_paras" DROP CONSTRAINT "sc_ai_closing_paras_parent_id_fk";
  
  ALTER TABLE "sc_vol_sections" DROP CONSTRAINT "sc_vol_sections_parent_id_fk";
  
  ALTER TABLE "_wsc_cols_v" DROP CONSTRAINT "_wsc_cols_v_parent_id_fk";
  
  ALTER TABLE "_vis_mis_c_v" DROP CONSTRAINT "_vis_mis_c_v_parent_id_fk";
  
  ALTER TABLE "_fnd_pts_v" DROP CONSTRAINT "_fnd_pts_v_parent_id_fk";
  
  ALTER TABLE "_wc_tabs_v" DROP CONSTRAINT "_wc_tabs_v_parent_id_fk";
  
  ALTER TABLE "_t_info_secs_v" DROP CONSTRAINT "_t_info_secs_v_parent_id_fk";
  
  ALTER TABLE "_ut_tabs_v" DROP CONSTRAINT "_ut_tabs_v_parent_id_fk";
  
  ALTER TABLE "_inv_slides_v" DROP CONSTRAINT "_inv_slides_v_parent_id_fk";
  
  ALTER TABLE "_inn_slides_v" DROP CONSTRAINT "_inn_slides_v_parent_id_fk";
  
  ALTER TABLE "_info_items_v" DROP CONSTRAINT "_info_items_v_parent_id_fk";
  
  ALTER TABLE "_iwc_cb_v" DROP CONSTRAINT "_iwc_cb_v_parent_id_fk";
  
  ALTER TABLE "_tp_p_v" DROP CONSTRAINT "_tp_p_v_parent_id_fk";
  
  ALTER TABLE "_tp_cards_v" DROP CONSTRAINT "_tp_cards_v_parent_id_fk";
  
  ALTER TABLE "_ev_h_v" DROP CONSTRAINT "_ev_h_v_parent_id_fk";
  
  ALTER TABLE "_ev_r_v" DROP CONSTRAINT "_ev_r_v_parent_id_fk";
  
  ALTER TABLE "_in_sld_c_v" DROP CONSTRAINT "_in_sld_c_v_parent_id_fk";
  
  ALTER TABLE "_bs_sec_v" DROP CONSTRAINT "_bs_sec_v_parent_id_fk";
  
  ALTER TABLE "_wi_paras_v" DROP CONSTRAINT "_wi_paras_v_parent_id_fk";
  
  ALTER TABLE "_nc_data_v" DROP CONSTRAINT "_nc_data_v_parent_id_fk";
  
  ALTER TABLE "_hch_cat_v" DROP CONSTRAINT "_hch_cat_v_parent_id_fk";
  
  ALTER TABLE "_ns_videos_v" DROP CONSTRAINT "_ns_videos_v_parent_id_fk";
  
  ALTER TABLE "_nsc_epaper_items_v" DROP CONSTRAINT "_nsc_epaper_items_v_parent_id_fk";
  
  ALTER TABLE "_nsc_news_articles_v" DROP CONSTRAINT "_nsc_news_articles_v_parent_id_fk";
  
  ALTER TABLE "_genz_col1_paras_v" DROP CONSTRAINT "_genz_col1_paras_v_parent_id_fk";
  
  ALTER TABLE "_genz_col2_paras_v" DROP CONSTRAINT "_genz_col2_paras_v_parent_id_fk";
  
  ALTER TABLE "_sc_benefits_cards_v" DROP CONSTRAINT "_sc_benefits_cards_v_parent_id_fk";
  
  ALTER TABLE "_sc_join_steps_v" DROP CONSTRAINT "_sc_join_steps_v_parent_id_fk";
  
  ALTER TABLE "_sc_media_gallery_v" DROP CONSTRAINT "_sc_media_gallery_v_parent_id_fk";
  
  ALTER TABLE "_sc_ai_intro_paras_v" DROP CONSTRAINT "_sc_ai_intro_paras_v_parent_id_fk";
  
  ALTER TABLE "_sc_ai_deal_items_v" DROP CONSTRAINT "_sc_ai_deal_items_v_parent_id_fk";
  
  ALTER TABLE "_sc_ai_payoff_items_v" DROP CONSTRAINT "_sc_ai_payoff_items_v_parent_id_fk";
  
  ALTER TABLE "_sc_ai_closing_paras_v" DROP CONSTRAINT "_sc_ai_closing_paras_v_parent_id_fk";
  
  ALTER TABLE "_sc_vol_sections_v" DROP CONSTRAINT "_sc_vol_sections_v_parent_id_fk";
  
  ALTER TABLE "live_rels" DROP CONSTRAINT "live_rels_pages_fk";
  
  ALTER TABLE "live_rels" DROP CONSTRAINT "live_rels_posts_fk";
  
  ALTER TABLE "live_rels" DROP CONSTRAINT "live_rels_media_fk";
  
  ALTER TABLE "_live_v_rels" DROP CONSTRAINT "_live_v_rels_pages_fk";
  
  ALTER TABLE "_live_v_rels" DROP CONSTRAINT "_live_v_rels_posts_fk";
  
  ALTER TABLE "_live_v_rels" DROP CONSTRAINT "_live_v_rels_media_fk";
  
  DROP INDEX IF EXISTS "vis_mis_c_icon_1_idx";
  DROP INDEX IF EXISTS "wc_tabs_image_1_idx";
  DROP INDEX IF EXISTS "t_info_secs_icon_image_1_idx";
  DROP INDEX IF EXISTS "ut_tabs_icon_1_idx";
  DROP INDEX IF EXISTS "inv_slides_image_1_idx";
  DROP INDEX IF EXISTS "inn_slides_image_1_idx";
  DROP INDEX IF EXISTS "info_items_icon_1_idx";
  DROP INDEX IF EXISTS "in_sld_c_image_1_idx";
  DROP INDEX IF EXISTS "bs_items_imgs_1_idx";
  DROP INDEX IF EXISTS "bs_sec_image_1_idx";
  DROP INDEX IF EXISTS "ns_videos_thumbnail_1_idx";
  DROP INDEX IF EXISTS "nsc_epaper_items_thumbnail_1_idx";
  DROP INDEX IF EXISTS "nsc_epaper_items_popup_image_1_idx";
  DROP INDEX IF EXISTS "nsc_news_articles_thumbnail_1_idx";
  DROP INDEX IF EXISTS "sc_benefits_cards_card_icon_1_idx";
  DROP INDEX IF EXISTS "sc_join_steps_step_icon_1_idx";
  DROP INDEX IF EXISTS "sc_media_gallery_image_1_idx";
  DROP INDEX IF EXISTS "sc_vol_sections_image_1_idx";
  DROP INDEX IF EXISTS "_vis_mis_c_v_icon_1_idx";
  DROP INDEX IF EXISTS "_wc_tabs_v_image_1_idx";
  DROP INDEX IF EXISTS "_t_info_secs_v_icon_image_1_idx";
  DROP INDEX IF EXISTS "_ut_tabs_v_icon_1_idx";
  DROP INDEX IF EXISTS "_inv_slides_v_image_1_idx";
  DROP INDEX IF EXISTS "_inn_slides_v_image_1_idx";
  DROP INDEX IF EXISTS "_info_items_v_icon_1_idx";
  DROP INDEX IF EXISTS "_in_sld_c_v_image_1_idx";
  DROP INDEX IF EXISTS "_bs_items_v_imgs_1_idx";
  DROP INDEX IF EXISTS "_bs_sec_v_image_1_idx";
  DROP INDEX IF EXISTS "_ns_videos_v_thumbnail_1_idx";
  DROP INDEX IF EXISTS "_nsc_epaper_items_v_thumbnail_1_idx";
  DROP INDEX IF EXISTS "_nsc_epaper_items_v_popup_image_1_idx";
  DROP INDEX IF EXISTS "_nsc_news_articles_v_thumbnail_1_idx";
  DROP INDEX IF EXISTS "_sc_benefits_cards_v_card_icon_1_idx";
  DROP INDEX IF EXISTS "_sc_join_steps_v_step_icon_1_idx";
  DROP INDEX IF EXISTS "_sc_media_gallery_v_image_1_idx";
  DROP INDEX IF EXISTS "_sc_vol_sections_v_image_1_idx";
  DROP INDEX IF EXISTS "live_hero_hero_image_idx";
  DROP INDEX IF EXISTS "live_rels_pages_id_idx";
  DROP INDEX IF EXISTS "live_rels_posts_id_idx";
  DROP INDEX IF EXISTS "live_rels_media_id_idx";
  DROP INDEX IF EXISTS "_live_v_version_hero_version_hero_image_idx";
  DROP INDEX IF EXISTS "_live_v_rels_pages_id_idx";
  DROP INDEX IF EXISTS "_live_v_rels_posts_id_idx";
  DROP INDEX IF EXISTS "_live_v_rels_media_id_idx";
  ALTER TABLE "live" ADD COLUMN "featured_image_id" integer;
  ALTER TABLE "live_rels" ADD COLUMN "live_id" integer;
  ALTER TABLE "live_rels" ADD COLUMN "categories_id" integer;
  ALTER TABLE "live_rels" ADD COLUMN "users_id" integer;
  ALTER TABLE "_live_v" ADD COLUMN "version_featured_image_id" integer;
  ALTER TABLE "_live_v_rels" ADD COLUMN "live_id" integer;
  ALTER TABLE "_live_v_rels" ADD COLUMN "categories_id" integer;
  ALTER TABLE "_live_v_rels" ADD COLUMN "users_id" integer;
  DO $$ BEGIN
   ALTER TABLE "live_populated_authors" ADD CONSTRAINT "live_populated_authors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_version_populated_authors" ADD CONSTRAINT "_live_v_version_populated_authors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_live_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  CREATE INDEX IF NOT EXISTS "live_populated_authors_order_idx" ON "live_populated_authors" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "live_populated_authors_parent_id_idx" ON "live_populated_authors" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_live_v_version_populated_authors_order_idx" ON "_live_v_version_populated_authors" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_live_v_version_populated_authors_parent_id_idx" ON "_live_v_version_populated_authors" USING btree ("_parent_id");
  DO $$ BEGIN
   ALTER TABLE "wsc_cols" ADD CONSTRAINT "wsc_cols_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_welcome_super_chennai_block_new"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "vis_mis_c" ADD CONSTRAINT "vis_mis_c_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_vision_mission_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "fnd_pts" ADD CONSTRAINT "fnd_pts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_foundations_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "wc_tabs" ADD CONSTRAINT "wc_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_why_chennai_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "t_info_secs" ADD CONSTRAINT "t_info_secs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_invest_page_border_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "ut_tabs" ADD CONSTRAINT "ut_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_invest_page_tab_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "inv_slides" ADD CONSTRAINT "inv_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_invest_page_slider_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "inn_slides" ADD CONSTRAINT "inn_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_innovate_page_slider_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "info_items" ADD CONSTRAINT "info_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_innovate_info_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "iwc_cb" ADD CONSTRAINT "iwc_cb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_imagewith_content"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "tp_p" ADD CONSTRAINT "tp_p_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_image_without_content_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "tp_cards" ADD CONSTRAINT "tp_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_image_without_content_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "ev_h" ADD CONSTRAINT "ev_h_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_table_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "ev_r" ADD CONSTRAINT "ev_r_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_table_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "in_sld_c" ADD CONSTRAINT "in_sld_c_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_inner_page_slider_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "bs_sec" ADD CONSTRAINT "bs_sec_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_benefit_sections_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "wi_paras" ADD CONSTRAINT "wi_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_intro_pink_text_with_content_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "nc_data" ADD CONSTRAINT "nc_data_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_work_network_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "hch_cat" ADD CONSTRAINT "hch_cat_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_health_care_hospitals_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "ns_videos" ADD CONSTRAINT "ns_videos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_namma_stories_videos_blockssss"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "nsc_epaper_items" ADD CONSTRAINT "nsc_epaper_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_namma_stories_news_article_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "nsc_news_articles" ADD CONSTRAINT "nsc_news_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_namma_stories_news_article_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "genz_col1_paras" ADD CONSTRAINT "genz_col1_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_namma_stories_gen_z_stage_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "genz_col2_paras" ADD CONSTRAINT "genz_col2_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_namma_stories_gen_z_stage_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_benefits_cards" ADD CONSTRAINT "sc_benefits_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_why_join_super_chennai_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_join_steps" ADD CONSTRAINT "sc_join_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_how_to_join_timeline_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_media_gallery" ADD CONSTRAINT "sc_media_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_media_highlights_gallery_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_ai_intro_paras" ADD CONSTRAINT "sc_ai_intro_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_a_i_art_challenge_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_ai_deal_items" ADD CONSTRAINT "sc_ai_deal_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_a_i_art_challenge_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_ai_payoff_items" ADD CONSTRAINT "sc_ai_payoff_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_a_i_art_challenge_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_ai_closing_paras" ADD CONSTRAINT "sc_ai_closing_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_a_i_art_challenge_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_vol_sections" ADD CONSTRAINT "sc_vol_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_become_a_volunteer_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_wsc_cols_v" ADD CONSTRAINT "_wsc_cols_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_welcome_super_chennai_block_new"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_vis_mis_c_v" ADD CONSTRAINT "_vis_mis_c_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_vision_mission_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_fnd_pts_v" ADD CONSTRAINT "_fnd_pts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_foundations_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_wc_tabs_v" ADD CONSTRAINT "_wc_tabs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_why_chennai_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_t_info_secs_v" ADD CONSTRAINT "_t_info_secs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_invest_page_border_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_ut_tabs_v" ADD CONSTRAINT "_ut_tabs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_invest_page_tab_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_inv_slides_v" ADD CONSTRAINT "_inv_slides_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_invest_page_slider_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_inn_slides_v" ADD CONSTRAINT "_inn_slides_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_innovate_page_slider_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_info_items_v" ADD CONSTRAINT "_info_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_innovate_info_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_iwc_cb_v" ADD CONSTRAINT "_iwc_cb_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_imagewith_content"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_tp_p_v" ADD CONSTRAINT "_tp_p_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_image_without_content_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_tp_cards_v" ADD CONSTRAINT "_tp_cards_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_image_without_content_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_ev_h_v" ADD CONSTRAINT "_ev_h_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_table_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_ev_r_v" ADD CONSTRAINT "_ev_r_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_table_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_in_sld_c_v" ADD CONSTRAINT "_in_sld_c_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_inner_page_slider_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_bs_sec_v" ADD CONSTRAINT "_bs_sec_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_benefit_sections_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_wi_paras_v" ADD CONSTRAINT "_wi_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_intro_pink_text_with_content_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_nc_data_v" ADD CONSTRAINT "_nc_data_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_work_network_section_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_hch_cat_v" ADD CONSTRAINT "_hch_cat_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_health_care_hospitals_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_ns_videos_v" ADD CONSTRAINT "_ns_videos_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_namma_stories_videos_blockssss"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_nsc_epaper_items_v" ADD CONSTRAINT "_nsc_epaper_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_namma_stories_news_article_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_nsc_news_articles_v" ADD CONSTRAINT "_nsc_news_articles_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_namma_stories_news_article_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_genz_col1_paras_v" ADD CONSTRAINT "_genz_col1_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_namma_stories_gen_z_stage_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_genz_col2_paras_v" ADD CONSTRAINT "_genz_col2_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_namma_stories_gen_z_stage_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_benefits_cards_v" ADD CONSTRAINT "_sc_benefits_cards_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_why_join_super_chennai_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_join_steps_v" ADD CONSTRAINT "_sc_join_steps_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_how_to_join_timeline_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_media_gallery_v" ADD CONSTRAINT "_sc_media_gallery_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_media_highlights_gallery_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_ai_intro_paras_v" ADD CONSTRAINT "_sc_ai_intro_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_a_i_art_challenge_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_ai_deal_items_v" ADD CONSTRAINT "_sc_ai_deal_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_a_i_art_challenge_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_ai_payoff_items_v" ADD CONSTRAINT "_sc_ai_payoff_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_a_i_art_challenge_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_ai_closing_paras_v" ADD CONSTRAINT "_sc_ai_closing_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_a_i_art_challenge_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_vol_sections_v" ADD CONSTRAINT "_sc_vol_sections_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_become_a_volunteer_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live" ADD CONSTRAINT "live_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_rels" ADD CONSTRAINT "live_rels_live_fk" FOREIGN KEY ("live_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_rels" ADD CONSTRAINT "live_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "live_rels" ADD CONSTRAINT "live_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v" ADD CONSTRAINT "_live_v_version_featured_image_id_media_id_fk" FOREIGN KEY ("version_featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_rels" ADD CONSTRAINT "_live_v_rels_live_fk" FOREIGN KEY ("live_id") REFERENCES "public"."live"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_rels" ADD CONSTRAINT "_live_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_live_v_rels" ADD CONSTRAINT "_live_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  CREATE INDEX IF NOT EXISTS "vis_mis_c_icon_idx" ON "vis_mis_c" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "wc_tabs_image_idx" ON "wc_tabs" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "t_info_secs_icon_image_idx" ON "t_info_secs" USING btree ("icon_image_id");
  CREATE INDEX IF NOT EXISTS "ut_tabs_icon_idx" ON "ut_tabs" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "inv_slides_image_idx" ON "inv_slides" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "inn_slides_image_idx" ON "inn_slides" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "info_items_icon_idx" ON "info_items" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "in_sld_c_image_idx" ON "in_sld_c" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "bs_items_imgs_idx" ON "bs_items" USING btree ("imgs_id");
  CREATE INDEX IF NOT EXISTS "bs_sec_image_idx" ON "bs_sec" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "ns_videos_thumbnail_idx" ON "ns_videos" USING btree ("thumbnail_id");
  CREATE INDEX IF NOT EXISTS "nsc_epaper_items_thumbnail_idx" ON "nsc_epaper_items" USING btree ("thumbnail_id");
  CREATE INDEX IF NOT EXISTS "nsc_epaper_items_popup_image_idx" ON "nsc_epaper_items" USING btree ("popup_image_id");
  CREATE INDEX IF NOT EXISTS "nsc_news_articles_thumbnail_idx" ON "nsc_news_articles" USING btree ("thumbnail_id");
  CREATE INDEX IF NOT EXISTS "sc_benefits_cards_card_icon_idx" ON "sc_benefits_cards" USING btree ("card_icon_id");
  CREATE INDEX IF NOT EXISTS "sc_join_steps_step_icon_idx" ON "sc_join_steps" USING btree ("step_icon_id");
  CREATE INDEX IF NOT EXISTS "sc_media_gallery_image_idx" ON "sc_media_gallery" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "sc_vol_sections_image_idx" ON "sc_vol_sections" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_vis_mis_c_v_icon_idx" ON "_vis_mis_c_v" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "_wc_tabs_v_image_idx" ON "_wc_tabs_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_t_info_secs_v_icon_image_idx" ON "_t_info_secs_v" USING btree ("icon_image_id");
  CREATE INDEX IF NOT EXISTS "_ut_tabs_v_icon_idx" ON "_ut_tabs_v" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "_inv_slides_v_image_idx" ON "_inv_slides_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_inn_slides_v_image_idx" ON "_inn_slides_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_info_items_v_icon_idx" ON "_info_items_v" USING btree ("icon_id");
  CREATE INDEX IF NOT EXISTS "_in_sld_c_v_image_idx" ON "_in_sld_c_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_bs_items_v_imgs_idx" ON "_bs_items_v" USING btree ("imgs_id");
  CREATE INDEX IF NOT EXISTS "_bs_sec_v_image_idx" ON "_bs_sec_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_ns_videos_v_thumbnail_idx" ON "_ns_videos_v" USING btree ("thumbnail_id");
  CREATE INDEX IF NOT EXISTS "_nsc_epaper_items_v_thumbnail_idx" ON "_nsc_epaper_items_v" USING btree ("thumbnail_id");
  CREATE INDEX IF NOT EXISTS "_nsc_epaper_items_v_popup_image_idx" ON "_nsc_epaper_items_v" USING btree ("popup_image_id");
  CREATE INDEX IF NOT EXISTS "_nsc_news_articles_v_thumbnail_idx" ON "_nsc_news_articles_v" USING btree ("thumbnail_id");
  CREATE INDEX IF NOT EXISTS "_sc_benefits_cards_v_card_icon_idx" ON "_sc_benefits_cards_v" USING btree ("card_icon_id");
  CREATE INDEX IF NOT EXISTS "_sc_join_steps_v_step_icon_idx" ON "_sc_join_steps_v" USING btree ("step_icon_id");
  CREATE INDEX IF NOT EXISTS "_sc_media_gallery_v_image_idx" ON "_sc_media_gallery_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_sc_vol_sections_v_image_idx" ON "_sc_vol_sections_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "live_hero_image_idx" ON "live" USING btree ("hero_image_id");
  CREATE INDEX IF NOT EXISTS "live_featured_image_idx" ON "live" USING btree ("featured_image_id");
  CREATE INDEX IF NOT EXISTS "live_rels_live_id_idx" ON "live_rels" USING btree ("live_id");
  CREATE INDEX IF NOT EXISTS "live_rels_categories_id_idx" ON "live_rels" USING btree ("categories_id");
  CREATE INDEX IF NOT EXISTS "live_rels_users_id_idx" ON "live_rels" USING btree ("users_id");
  CREATE INDEX IF NOT EXISTS "_live_v_version_version_hero_image_idx" ON "_live_v" USING btree ("version_hero_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_version_version_featured_image_idx" ON "_live_v" USING btree ("version_featured_image_id");
  CREATE INDEX IF NOT EXISTS "_live_v_rels_live_id_idx" ON "_live_v_rels" USING btree ("live_id");
  CREATE INDEX IF NOT EXISTS "_live_v_rels_categories_id_idx" ON "_live_v_rels" USING btree ("categories_id");
  CREATE INDEX IF NOT EXISTS "_live_v_rels_users_id_idx" ON "_live_v_rels" USING btree ("users_id");
  ALTER TABLE "pages_hero_links_link_gallery" DROP COLUMN IF EXISTS "link";
  ALTER TABLE "_pages_v_version_hero_links_link_gallery" DROP COLUMN IF EXISTS "link";
  ALTER TABLE "live" DROP COLUMN IF EXISTS "hero_type";
  ALTER TABLE "live" DROP COLUMN IF EXISTS "hero_heading";
  ALTER TABLE "live" DROP COLUMN IF EXISTS "hero_background_color";
  ALTER TABLE "live_rels" DROP COLUMN IF EXISTS "pages_id";
  ALTER TABLE "live_rels" DROP COLUMN IF EXISTS "posts_id";
  ALTER TABLE "live_rels" DROP COLUMN IF EXISTS "media_id";
  ALTER TABLE "_live_v" DROP COLUMN IF EXISTS "version_hero_type";
  ALTER TABLE "_live_v" DROP COLUMN IF EXISTS "version_hero_heading";
  ALTER TABLE "_live_v" DROP COLUMN IF EXISTS "version_hero_background_color";
  ALTER TABLE "_live_v_rels" DROP COLUMN IF EXISTS "pages_id";
  ALTER TABLE "_live_v_rels" DROP COLUMN IF EXISTS "posts_id";
  ALTER TABLE "_live_v_rels" DROP COLUMN IF EXISTS "media_id";
  ALTER TABLE "header_nav_items_link_gallery" DROP COLUMN IF EXISTS "link";
  DROP TYPE "public"."enum_live_hero_links_link_type";
  DROP TYPE "public"."enum_live_hero_links_link_appearance";
  DROP TYPE "public"."enum_live_blocks_social_reel_slider_content_type";
  DROP TYPE "public"."enum_live_blocks_main_page_banner_background_color";
  DROP TYPE "public"."enum_live_blocks_intro_text_block_marquee_text_size";
  DROP TYPE "public"."enum_live_blocks_intro_text_block_background_type";
  DROP TYPE "public"."enum_live_blocks_live_intror_section_image_position";
  DROP TYPE "public"."enum_live_blocks_live_intror_section_marquee_text_size";
  DROP TYPE "public"."enum_live_blocks_innovate_info_section_block_image_position";
  DROP TYPE "public"."enum_live_blocks_metro_madras_block_features_icon_type";
  DROP TYPE "public"."enum_live_blocks_metro_the_details_block_details_icon_type";
  DROP TYPE "public"."enum_live_blocks_metro_registration_block_status";
  DROP TYPE "public"."enum_live_hero_type";
  DROP TYPE "public"."enum_live_hero_background_color";
  DROP TYPE "public"."enum__live_v_version_hero_links_link_type";
  DROP TYPE "public"."enum__live_v_version_hero_links_link_appearance";
  DROP TYPE "public"."enum__live_v_blocks_social_reel_slider_content_type";
  DROP TYPE "public"."enum__live_v_blocks_main_page_banner_background_color";
  DROP TYPE "public"."enum__live_v_blocks_intro_text_block_marquee_text_size";
  DROP TYPE "public"."enum__live_v_blocks_intro_text_block_background_type";
  DROP TYPE "public"."enum__live_v_blocks_live_intror_section_image_position";
  DROP TYPE "public"."enum__live_v_blocks_live_intror_section_marquee_text_size";
  DROP TYPE "public"."enum__live_v_blocks_innovate_info_section_block_image_position";
  DROP TYPE "public"."enum__live_v_blocks_metro_madras_block_features_icon_type";
  DROP TYPE "public"."enum__live_v_blocks_metro_the_details_block_details_icon_type";
  DROP TYPE "public"."enum__live_v_blocks_metro_registration_block_status";
  DROP TYPE "public"."enum__live_v_version_hero_type";
  DROP TYPE "public"."enum__live_v_version_hero_background_color";`)
}
