import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_sc_benefits_cards_theme_color" AS ENUM('blue', 'pink');
  CREATE TYPE "public"."enum_sc_join_steps_theme_color" AS ENUM('blue', 'pink');
  CREATE TYPE "public"."enum__sc_benefits_cards_v_theme_color" AS ENUM('blue', 'pink');
  CREATE TYPE "public"."enum__sc_join_steps_v_theme_color" AS ENUM('blue', 'pink');
  CREATE TABLE IF NOT EXISTS "pages_blocks_chezquizz_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_chezquizz" (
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
  
  CREATE TABLE IF NOT EXISTS "ns_videos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"thumbnail_id" integer,
  	"iframe_link" varchar,
  	"director_name" varchar,
  	"director_mail" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_namma_stories_videos_blockssss" (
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
  
  CREATE TABLE IF NOT EXISTS "nsc_epaper_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"company" varchar,
  	"title" varchar,
  	"thumbnail_id" integer,
  	"popup_image_id" integer
  );
  
  CREATE TABLE IF NOT EXISTS "nsc_news_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"company" varchar,
  	"title" varchar,
  	"content" varchar,
  	"thumbnail_id" integer,
  	"external_link" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_namma_stories_news_article_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'Namma Stories',
  	"section_subtitle" varchar DEFAULT 'Stay updated with the latest images, videos, and highlights from SuperChennai’s events, announcements, and developments.',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_event_closed_notice_block" (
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
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_car_rally_block" (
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
  
  CREATE TABLE IF NOT EXISTS "genz_col1_paras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "genz_col2_paras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_namma_stories_gen_z_stage_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'Chennai, This is Your Stage.',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "sc_benefits_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"card_icon_id" integer,
  	"card_title" varchar,
  	"card_text" varchar,
  	"theme_color" "enum_sc_benefits_cards_theme_color" DEFAULT 'blue'
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_why_join_super_chennai_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'WHY JOIN SUPER CHENNAI?',
  	"section_description" varchar DEFAULT 'We''''re creating a fresh digital movement powered by Gen Z creators who genuinely live the city. Whether you love street culture, fashion, cinema, hidden places, memes, or storytelling - this platform is for you.',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "sc_join_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"step_number" varchar,
  	"step_icon_id" integer,
  	"step_description" varchar,
  	"theme_color" "enum_sc_join_steps_theme_color" DEFAULT 'blue'
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_how_to_join_timeline_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'HOW TO JOIN?',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_contact_sales_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'JOIN THE COLLECTIVE',
  	"subtext" varchar DEFAULT 'Submit your details and show us your Chennai through a 30-60 second reel. Auditions are officially open now.',
  	"hero_image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_super_chennai_quiz_block" (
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
  
  CREATE TABLE IF NOT EXISTS "sc_media_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_media_highlights_gallery_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'Media Highlights',
  	"ticker_text" varchar DEFAULT 'Gallery',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "sc_ai_intro_paras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "sc_ai_deal_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item_text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "sc_ai_payoff_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item_text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "sc_ai_closing_paras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_a_i_art_challenge_block" (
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
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_arratai_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Arattai with',
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "ag_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Gallery Highlight',
  	"image_id" integer
  );
  
  CREATE TABLE IF NOT EXISTS "b_ag" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'Media Highlights',
  	"section_subtitle" varchar DEFAULT 'A collection of stage highlights, speaker sessions, interactions, and memento-giving moments from the conclave.',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_lets_talk_chennai_block" (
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
  
  CREATE TABLE IF NOT EXISTS "sc_vol_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"link_text" varchar DEFAULT 'Explore More',
  	"link_url" varchar DEFAULT '#'
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_become_a_volunteer_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'Become a Volunteer',
  	"main_description" varchar DEFAULT 'Join hands with Super Chennai to make a meaningful difference across the city. Explore our volunteer initiatives, contribute your time and skills, and be a part of our growing community.',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "ldi_pts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"desc" varchar,
  	"imgs_id" integer,
  	"para" varchar,
  	"location" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "b_ldi" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'Popular Horror Houses & Haunted Attractions in Chennai',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_chezquizz_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_chezquizz" (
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
  
  CREATE TABLE IF NOT EXISTS "_ns_videos_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"thumbnail_id" integer,
  	"iframe_link" varchar,
  	"director_name" varchar,
  	"director_mail" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_namma_stories_videos_blockssss" (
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
  
  CREATE TABLE IF NOT EXISTS "_nsc_epaper_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"company" varchar,
  	"title" varchar,
  	"thumbnail_id" integer,
  	"popup_image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_nsc_news_articles_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"company" varchar,
  	"title" varchar,
  	"content" varchar,
  	"thumbnail_id" integer,
  	"external_link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_namma_stories_news_article_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'Namma Stories',
  	"section_subtitle" varchar DEFAULT 'Stay updated with the latest images, videos, and highlights from SuperChennai’s events, announcements, and developments.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_event_closed_notice_block" (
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
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_car_rally_block" (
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
  
  CREATE TABLE IF NOT EXISTS "_genz_col1_paras_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_genz_col2_paras_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_namma_stories_gen_z_stage_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'Chennai, This is Your Stage.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_sc_benefits_cards_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"card_icon_id" integer,
  	"card_title" varchar,
  	"card_text" varchar,
  	"theme_color" "enum__sc_benefits_cards_v_theme_color" DEFAULT 'blue',
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_why_join_super_chennai_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'WHY JOIN SUPER CHENNAI?',
  	"section_description" varchar DEFAULT 'We''''re creating a fresh digital movement powered by Gen Z creators who genuinely live the city. Whether you love street culture, fashion, cinema, hidden places, memes, or storytelling - this platform is for you.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_sc_join_steps_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"step_number" varchar,
  	"step_icon_id" integer,
  	"step_description" varchar,
  	"theme_color" "enum__sc_join_steps_v_theme_color" DEFAULT 'blue',
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_how_to_join_timeline_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'HOW TO JOIN?',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_contact_sales_form_block" (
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
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_super_chennai_quiz_block" (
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
  
  CREATE TABLE IF NOT EXISTS "_sc_media_gallery_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_media_highlights_gallery_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'Media Highlights',
  	"ticker_text" varchar DEFAULT 'Gallery',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_sc_ai_intro_paras_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_sc_ai_deal_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"item_text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_sc_ai_payoff_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"item_text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_sc_ai_closing_paras_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_a_i_art_challenge_block" (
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
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_arratai_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Arattai with',
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_ag_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Gallery Highlight',
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_b_ag_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'Media Highlights',
  	"section_subtitle" varchar DEFAULT 'A collection of stage highlights, speaker sessions, interactions, and memento-giving moments from the conclave.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_lets_talk_chennai_block" (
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
  
  CREATE TABLE IF NOT EXISTS "_sc_vol_sections_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"link_text" varchar DEFAULT 'Explore More',
  	"link_url" varchar DEFAULT '#',
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_become_a_volunteer_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'Become a Volunteer',
  	"main_description" varchar DEFAULT 'Join hands with Super Chennai to make a meaningful difference across the city. Explore our volunteer initiatives, contribute your time and skills, and be a part of our growing community.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_ldi_pts_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"desc" varchar,
  	"imgs_id" integer,
  	"para" varchar,
  	"location" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_b_ldi_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_title" varchar DEFAULT 'Popular Horror Houses & Haunted Attractions in Chennai',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "registration_dashboard" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "pages_blocks_allevents" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_innovate_slider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "eb_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_expanding_brand_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "am_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_awards_milestones_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sl_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sl_categories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_social_leadership_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_allevents" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_innovate_slider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_eb_items_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_expanding_brand_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_am_items_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_awards_milestones_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sl_content_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sl_categories_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_social_leadership_block" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_allevents" CASCADE;
  DROP TABLE "pages_blocks_innovate_slider" CASCADE;
  DROP TABLE "eb_items" CASCADE;
  DROP TABLE "pages_blocks_expanding_brand_block" CASCADE;
  DROP TABLE "am_items" CASCADE;
  DROP TABLE "pages_blocks_awards_milestones_block" CASCADE;
  DROP TABLE "sl_content" CASCADE;
  DROP TABLE "sl_categories" CASCADE;
  DROP TABLE "pages_blocks_social_leadership_block" CASCADE;
  DROP TABLE "_pages_v_blocks_allevents" CASCADE;
  DROP TABLE "_pages_v_blocks_innovate_slider" CASCADE;
  DROP TABLE "_eb_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_expanding_brand_block" CASCADE;
  DROP TABLE "_am_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_awards_milestones_block" CASCADE;
  DROP TABLE "_sl_content_v" CASCADE;
  DROP TABLE "_sl_categories_v" CASCADE;
  DROP TABLE "_pages_v_blocks_social_leadership_block" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "registration_dashboard_id" integer;
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_chezquizz_paragraphs" ADD CONSTRAINT "pages_blocks_chezquizz_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_chezquizz"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_chezquizz" ADD CONSTRAINT "pages_blocks_chezquizz_central_sketch_id_media_id_fk" FOREIGN KEY ("central_sketch_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_chezquizz" ADD CONSTRAINT "pages_blocks_chezquizz_temple_sketch_id_media_id_fk" FOREIGN KEY ("temple_sketch_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_chezquizz" ADD CONSTRAINT "pages_blocks_chezquizz_lighthouse_sketch_id_media_id_fk" FOREIGN KEY ("lighthouse_sketch_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_chezquizz" ADD CONSTRAINT "pages_blocks_chezquizz_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "ns_videos" ADD CONSTRAINT "ns_videos_thumbnail_id_media_id_fk" FOREIGN KEY ("thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "ns_videos" ADD CONSTRAINT "ns_videos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_namma_stories_videos_blockssss"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_namma_stories_videos_blockssss" ADD CONSTRAINT "pages_blocks_namma_stories_videos_blockssss_winner_thumbnail_id_media_id_fk" FOREIGN KEY ("winner_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_namma_stories_videos_blockssss" ADD CONSTRAINT "pages_blocks_namma_stories_videos_blockssss_runner_up1_thumbnail_id_media_id_fk" FOREIGN KEY ("runner_up1_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_namma_stories_videos_blockssss" ADD CONSTRAINT "pages_blocks_namma_stories_videos_blockssss_runner_up2_thumbnail_id_media_id_fk" FOREIGN KEY ("runner_up2_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_namma_stories_videos_blockssss" ADD CONSTRAINT "pages_blocks_namma_stories_videos_blockssss_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "nsc_epaper_items" ADD CONSTRAINT "nsc_epaper_items_thumbnail_id_media_id_fk" FOREIGN KEY ("thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "nsc_epaper_items" ADD CONSTRAINT "nsc_epaper_items_popup_image_id_media_id_fk" FOREIGN KEY ("popup_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "nsc_epaper_items" ADD CONSTRAINT "nsc_epaper_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_namma_stories_news_article_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "nsc_news_articles" ADD CONSTRAINT "nsc_news_articles_thumbnail_id_media_id_fk" FOREIGN KEY ("thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "nsc_news_articles" ADD CONSTRAINT "nsc_news_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_namma_stories_news_article_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_namma_stories_news_article_section" ADD CONSTRAINT "pages_blocks_namma_stories_news_article_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_event_closed_notice_block" ADD CONSTRAINT "pages_blocks_event_closed_notice_block_bg_decoration_image_id_media_id_fk" FOREIGN KEY ("bg_decoration_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_event_closed_notice_block" ADD CONSTRAINT "pages_blocks_event_closed_notice_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_car_rally_block" ADD CONSTRAINT "pages_blocks_car_rally_block_banner_image_id_media_id_fk" FOREIGN KEY ("banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_car_rally_block" ADD CONSTRAINT "pages_blocks_car_rally_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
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
   ALTER TABLE "pages_blocks_namma_stories_gen_z_stage_block" ADD CONSTRAINT "pages_blocks_namma_stories_gen_z_stage_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_benefits_cards" ADD CONSTRAINT "sc_benefits_cards_card_icon_id_media_id_fk" FOREIGN KEY ("card_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_benefits_cards" ADD CONSTRAINT "sc_benefits_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_why_join_super_chennai_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_why_join_super_chennai_block" ADD CONSTRAINT "pages_blocks_why_join_super_chennai_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_join_steps" ADD CONSTRAINT "sc_join_steps_step_icon_id_media_id_fk" FOREIGN KEY ("step_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_join_steps" ADD CONSTRAINT "sc_join_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_how_to_join_timeline_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_how_to_join_timeline_block" ADD CONSTRAINT "pages_blocks_how_to_join_timeline_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_contact_sales_form_block" ADD CONSTRAINT "pages_blocks_contact_sales_form_block_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_contact_sales_form_block" ADD CONSTRAINT "pages_blocks_contact_sales_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_super_chennai_quiz_block" ADD CONSTRAINT "pages_blocks_super_chennai_quiz_block_banner_image_id_media_id_fk" FOREIGN KEY ("banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_super_chennai_quiz_block" ADD CONSTRAINT "pages_blocks_super_chennai_quiz_block_powered_by_logo_id_media_id_fk" FOREIGN KEY ("powered_by_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_super_chennai_quiz_block" ADD CONSTRAINT "pages_blocks_super_chennai_quiz_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_media_gallery" ADD CONSTRAINT "sc_media_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_media_gallery" ADD CONSTRAINT "sc_media_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_media_highlights_gallery_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_media_highlights_gallery_block" ADD CONSTRAINT "pages_blocks_media_highlights_gallery_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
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
   ALTER TABLE "pages_blocks_a_i_art_challenge_block" ADD CONSTRAINT "pages_blocks_a_i_art_challenge_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_arratai_content" ADD CONSTRAINT "pages_blocks_arratai_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "ag_items" ADD CONSTRAINT "ag_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "ag_items" ADD CONSTRAINT "ag_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b_ag"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "b_ag" ADD CONSTRAINT "b_ag_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_lets_talk_chennai_block" ADD CONSTRAINT "pages_blocks_lets_talk_chennai_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_vol_sections" ADD CONSTRAINT "sc_vol_sections_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sc_vol_sections" ADD CONSTRAINT "sc_vol_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_become_a_volunteer_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_become_a_volunteer_block" ADD CONSTRAINT "pages_blocks_become_a_volunteer_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "ldi_pts" ADD CONSTRAINT "ldi_pts_imgs_id_media_id_fk" FOREIGN KEY ("imgs_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "ldi_pts" ADD CONSTRAINT "ldi_pts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b_ldi"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "b_ldi" ADD CONSTRAINT "b_ldi_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_chezquizz_paragraphs" ADD CONSTRAINT "_pages_v_blocks_chezquizz_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_chezquizz"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_chezquizz" ADD CONSTRAINT "_pages_v_blocks_chezquizz_central_sketch_id_media_id_fk" FOREIGN KEY ("central_sketch_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_chezquizz" ADD CONSTRAINT "_pages_v_blocks_chezquizz_temple_sketch_id_media_id_fk" FOREIGN KEY ("temple_sketch_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_chezquizz" ADD CONSTRAINT "_pages_v_blocks_chezquizz_lighthouse_sketch_id_media_id_fk" FOREIGN KEY ("lighthouse_sketch_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_chezquizz" ADD CONSTRAINT "_pages_v_blocks_chezquizz_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_ns_videos_v" ADD CONSTRAINT "_ns_videos_v_thumbnail_id_media_id_fk" FOREIGN KEY ("thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_ns_videos_v" ADD CONSTRAINT "_ns_videos_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_namma_stories_videos_blockssss"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_namma_stories_videos_blockssss" ADD CONSTRAINT "_pages_v_blocks_namma_stories_videos_blockssss_winner_thumbnail_id_media_id_fk" FOREIGN KEY ("winner_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_namma_stories_videos_blockssss" ADD CONSTRAINT "_pages_v_blocks_namma_stories_videos_blockssss_runner_up1_thumbnail_id_media_id_fk" FOREIGN KEY ("runner_up1_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_namma_stories_videos_blockssss" ADD CONSTRAINT "_pages_v_blocks_namma_stories_videos_blockssss_runner_up2_thumbnail_id_media_id_fk" FOREIGN KEY ("runner_up2_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_namma_stories_videos_blockssss" ADD CONSTRAINT "_pages_v_blocks_namma_stories_videos_blockssss_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_nsc_epaper_items_v" ADD CONSTRAINT "_nsc_epaper_items_v_thumbnail_id_media_id_fk" FOREIGN KEY ("thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_nsc_epaper_items_v" ADD CONSTRAINT "_nsc_epaper_items_v_popup_image_id_media_id_fk" FOREIGN KEY ("popup_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_nsc_epaper_items_v" ADD CONSTRAINT "_nsc_epaper_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_namma_stories_news_article_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_nsc_news_articles_v" ADD CONSTRAINT "_nsc_news_articles_v_thumbnail_id_media_id_fk" FOREIGN KEY ("thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_nsc_news_articles_v" ADD CONSTRAINT "_nsc_news_articles_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_namma_stories_news_article_section"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_namma_stories_news_article_section" ADD CONSTRAINT "_pages_v_blocks_namma_stories_news_article_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_event_closed_notice_block" ADD CONSTRAINT "_pages_v_blocks_event_closed_notice_block_bg_decoration_image_id_media_id_fk" FOREIGN KEY ("bg_decoration_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_event_closed_notice_block" ADD CONSTRAINT "_pages_v_blocks_event_closed_notice_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_car_rally_block" ADD CONSTRAINT "_pages_v_blocks_car_rally_block_banner_image_id_media_id_fk" FOREIGN KEY ("banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_car_rally_block" ADD CONSTRAINT "_pages_v_blocks_car_rally_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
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
   ALTER TABLE "_pages_v_blocks_namma_stories_gen_z_stage_block" ADD CONSTRAINT "_pages_v_blocks_namma_stories_gen_z_stage_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_benefits_cards_v" ADD CONSTRAINT "_sc_benefits_cards_v_card_icon_id_media_id_fk" FOREIGN KEY ("card_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_benefits_cards_v" ADD CONSTRAINT "_sc_benefits_cards_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_why_join_super_chennai_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_why_join_super_chennai_block" ADD CONSTRAINT "_pages_v_blocks_why_join_super_chennai_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_join_steps_v" ADD CONSTRAINT "_sc_join_steps_v_step_icon_id_media_id_fk" FOREIGN KEY ("step_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_join_steps_v" ADD CONSTRAINT "_sc_join_steps_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_how_to_join_timeline_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_how_to_join_timeline_block" ADD CONSTRAINT "_pages_v_blocks_how_to_join_timeline_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_contact_sales_form_block" ADD CONSTRAINT "_pages_v_blocks_contact_sales_form_block_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_contact_sales_form_block" ADD CONSTRAINT "_pages_v_blocks_contact_sales_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_super_chennai_quiz_block" ADD CONSTRAINT "_pages_v_blocks_super_chennai_quiz_block_banner_image_id_media_id_fk" FOREIGN KEY ("banner_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_super_chennai_quiz_block" ADD CONSTRAINT "_pages_v_blocks_super_chennai_quiz_block_powered_by_logo_id_media_id_fk" FOREIGN KEY ("powered_by_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_super_chennai_quiz_block" ADD CONSTRAINT "_pages_v_blocks_super_chennai_quiz_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_media_gallery_v" ADD CONSTRAINT "_sc_media_gallery_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_media_gallery_v" ADD CONSTRAINT "_sc_media_gallery_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_media_highlights_gallery_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_media_highlights_gallery_block" ADD CONSTRAINT "_pages_v_blocks_media_highlights_gallery_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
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
   ALTER TABLE "_pages_v_blocks_a_i_art_challenge_block" ADD CONSTRAINT "_pages_v_blocks_a_i_art_challenge_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_arratai_content" ADD CONSTRAINT "_pages_v_blocks_arratai_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_ag_items_v" ADD CONSTRAINT "_ag_items_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_ag_items_v" ADD CONSTRAINT "_ag_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b_ag_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_b_ag_v" ADD CONSTRAINT "_b_ag_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_lets_talk_chennai_block" ADD CONSTRAINT "_pages_v_blocks_lets_talk_chennai_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_vol_sections_v" ADD CONSTRAINT "_sc_vol_sections_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sc_vol_sections_v" ADD CONSTRAINT "_sc_vol_sections_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_become_a_volunteer_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_become_a_volunteer_block" ADD CONSTRAINT "_pages_v_blocks_become_a_volunteer_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_ldi_pts_v" ADD CONSTRAINT "_ldi_pts_v_imgs_id_media_id_fk" FOREIGN KEY ("imgs_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_ldi_pts_v" ADD CONSTRAINT "_ldi_pts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b_ldi_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_b_ldi_v" ADD CONSTRAINT "_b_ldi_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  CREATE INDEX IF NOT EXISTS "pages_blocks_chezquizz_paragraphs_order_idx" ON "pages_blocks_chezquizz_paragraphs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_chezquizz_paragraphs_parent_id_idx" ON "pages_blocks_chezquizz_paragraphs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_chezquizz_order_idx" ON "pages_blocks_chezquizz" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_chezquizz_parent_id_idx" ON "pages_blocks_chezquizz" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_chezquizz_path_idx" ON "pages_blocks_chezquizz" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "pages_blocks_chezquizz_central_sketch_idx" ON "pages_blocks_chezquizz" USING btree ("central_sketch_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_chezquizz_temple_sketch_idx" ON "pages_blocks_chezquizz" USING btree ("temple_sketch_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_chezquizz_lighthouse_sketch_idx" ON "pages_blocks_chezquizz" USING btree ("lighthouse_sketch_id");
  CREATE INDEX IF NOT EXISTS "ns_videos_order_idx" ON "ns_videos" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "ns_videos_parent_id_idx" ON "ns_videos" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "ns_videos_thumbnail_idx" ON "ns_videos" USING btree ("thumbnail_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_namma_stories_videos_blockssss_order_idx" ON "pages_blocks_namma_stories_videos_blockssss" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_namma_stories_videos_blockssss_parent_id_idx" ON "pages_blocks_namma_stories_videos_blockssss" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_namma_stories_videos_blockssss_path_idx" ON "pages_blocks_namma_stories_videos_blockssss" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "pages_blocks_namma_stories_videos_blockssss_winner_thumbnail_idx" ON "pages_blocks_namma_stories_videos_blockssss" USING btree ("winner_thumbnail_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_namma_stories_videos_blockssss_runner_up1_thumbnail_idx" ON "pages_blocks_namma_stories_videos_blockssss" USING btree ("runner_up1_thumbnail_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_namma_stories_videos_blockssss_runner_up2_thumbnail_idx" ON "pages_blocks_namma_stories_videos_blockssss" USING btree ("runner_up2_thumbnail_id");
  CREATE INDEX IF NOT EXISTS "nsc_epaper_items_order_idx" ON "nsc_epaper_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "nsc_epaper_items_parent_id_idx" ON "nsc_epaper_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "nsc_epaper_items_thumbnail_idx" ON "nsc_epaper_items" USING btree ("thumbnail_id");
  CREATE INDEX IF NOT EXISTS "nsc_epaper_items_popup_image_idx" ON "nsc_epaper_items" USING btree ("popup_image_id");
  CREATE INDEX IF NOT EXISTS "nsc_news_articles_order_idx" ON "nsc_news_articles" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "nsc_news_articles_parent_id_idx" ON "nsc_news_articles" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "nsc_news_articles_thumbnail_idx" ON "nsc_news_articles" USING btree ("thumbnail_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_namma_stories_news_article_section_order_idx" ON "pages_blocks_namma_stories_news_article_section" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_namma_stories_news_article_section_parent_id_idx" ON "pages_blocks_namma_stories_news_article_section" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_namma_stories_news_article_section_path_idx" ON "pages_blocks_namma_stories_news_article_section" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "pages_blocks_event_closed_notice_block_order_idx" ON "pages_blocks_event_closed_notice_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_event_closed_notice_block_parent_id_idx" ON "pages_blocks_event_closed_notice_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_event_closed_notice_block_path_idx" ON "pages_blocks_event_closed_notice_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "pages_blocks_event_closed_notice_block_bg_decoration_image_idx" ON "pages_blocks_event_closed_notice_block" USING btree ("bg_decoration_image_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_car_rally_block_order_idx" ON "pages_blocks_car_rally_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_car_rally_block_parent_id_idx" ON "pages_blocks_car_rally_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_car_rally_block_path_idx" ON "pages_blocks_car_rally_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "pages_blocks_car_rally_block_banner_image_idx" ON "pages_blocks_car_rally_block" USING btree ("banner_image_id");
  CREATE INDEX IF NOT EXISTS "genz_col1_paras_order_idx" ON "genz_col1_paras" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "genz_col1_paras_parent_id_idx" ON "genz_col1_paras" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "genz_col2_paras_order_idx" ON "genz_col2_paras" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "genz_col2_paras_parent_id_idx" ON "genz_col2_paras" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_namma_stories_gen_z_stage_block_order_idx" ON "pages_blocks_namma_stories_gen_z_stage_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_namma_stories_gen_z_stage_block_parent_id_idx" ON "pages_blocks_namma_stories_gen_z_stage_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_namma_stories_gen_z_stage_block_path_idx" ON "pages_blocks_namma_stories_gen_z_stage_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "sc_benefits_cards_order_idx" ON "sc_benefits_cards" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "sc_benefits_cards_parent_id_idx" ON "sc_benefits_cards" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "sc_benefits_cards_card_icon_idx" ON "sc_benefits_cards" USING btree ("card_icon_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_why_join_super_chennai_block_order_idx" ON "pages_blocks_why_join_super_chennai_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_why_join_super_chennai_block_parent_id_idx" ON "pages_blocks_why_join_super_chennai_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_why_join_super_chennai_block_path_idx" ON "pages_blocks_why_join_super_chennai_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "sc_join_steps_order_idx" ON "sc_join_steps" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "sc_join_steps_parent_id_idx" ON "sc_join_steps" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "sc_join_steps_step_icon_idx" ON "sc_join_steps" USING btree ("step_icon_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_how_to_join_timeline_block_order_idx" ON "pages_blocks_how_to_join_timeline_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_how_to_join_timeline_block_parent_id_idx" ON "pages_blocks_how_to_join_timeline_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_how_to_join_timeline_block_path_idx" ON "pages_blocks_how_to_join_timeline_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "pages_blocks_contact_sales_form_block_order_idx" ON "pages_blocks_contact_sales_form_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_contact_sales_form_block_parent_id_idx" ON "pages_blocks_contact_sales_form_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_contact_sales_form_block_path_idx" ON "pages_blocks_contact_sales_form_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "pages_blocks_contact_sales_form_block_hero_image_idx" ON "pages_blocks_contact_sales_form_block" USING btree ("hero_image_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_super_chennai_quiz_block_order_idx" ON "pages_blocks_super_chennai_quiz_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_super_chennai_quiz_block_parent_id_idx" ON "pages_blocks_super_chennai_quiz_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_super_chennai_quiz_block_path_idx" ON "pages_blocks_super_chennai_quiz_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "pages_blocks_super_chennai_quiz_block_banner_image_idx" ON "pages_blocks_super_chennai_quiz_block" USING btree ("banner_image_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_super_chennai_quiz_block_powered_by_logo_idx" ON "pages_blocks_super_chennai_quiz_block" USING btree ("powered_by_logo_id");
  CREATE INDEX IF NOT EXISTS "sc_media_gallery_order_idx" ON "sc_media_gallery" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "sc_media_gallery_parent_id_idx" ON "sc_media_gallery" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "sc_media_gallery_image_idx" ON "sc_media_gallery" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_media_highlights_gallery_block_order_idx" ON "pages_blocks_media_highlights_gallery_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_media_highlights_gallery_block_parent_id_idx" ON "pages_blocks_media_highlights_gallery_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_media_highlights_gallery_block_path_idx" ON "pages_blocks_media_highlights_gallery_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "sc_ai_intro_paras_order_idx" ON "sc_ai_intro_paras" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "sc_ai_intro_paras_parent_id_idx" ON "sc_ai_intro_paras" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "sc_ai_deal_items_order_idx" ON "sc_ai_deal_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "sc_ai_deal_items_parent_id_idx" ON "sc_ai_deal_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "sc_ai_payoff_items_order_idx" ON "sc_ai_payoff_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "sc_ai_payoff_items_parent_id_idx" ON "sc_ai_payoff_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "sc_ai_closing_paras_order_idx" ON "sc_ai_closing_paras" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "sc_ai_closing_paras_parent_id_idx" ON "sc_ai_closing_paras" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_a_i_art_challenge_block_order_idx" ON "pages_blocks_a_i_art_challenge_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_a_i_art_challenge_block_parent_id_idx" ON "pages_blocks_a_i_art_challenge_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_a_i_art_challenge_block_path_idx" ON "pages_blocks_a_i_art_challenge_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "pages_blocks_arratai_content_order_idx" ON "pages_blocks_arratai_content" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_arratai_content_parent_id_idx" ON "pages_blocks_arratai_content" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_arratai_content_path_idx" ON "pages_blocks_arratai_content" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "ag_items_order_idx" ON "ag_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "ag_items_parent_id_idx" ON "ag_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "ag_items_image_idx" ON "ag_items" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "b_ag_order_idx" ON "b_ag" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "b_ag_parent_id_idx" ON "b_ag" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "b_ag_path_idx" ON "b_ag" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "pages_blocks_lets_talk_chennai_block_order_idx" ON "pages_blocks_lets_talk_chennai_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_lets_talk_chennai_block_parent_id_idx" ON "pages_blocks_lets_talk_chennai_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_lets_talk_chennai_block_path_idx" ON "pages_blocks_lets_talk_chennai_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "sc_vol_sections_order_idx" ON "sc_vol_sections" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "sc_vol_sections_parent_id_idx" ON "sc_vol_sections" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "sc_vol_sections_image_idx" ON "sc_vol_sections" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_become_a_volunteer_block_order_idx" ON "pages_blocks_become_a_volunteer_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_become_a_volunteer_block_parent_id_idx" ON "pages_blocks_become_a_volunteer_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_become_a_volunteer_block_path_idx" ON "pages_blocks_become_a_volunteer_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "ldi_pts_order_idx" ON "ldi_pts" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "ldi_pts_parent_id_idx" ON "ldi_pts" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "ldi_pts_imgs_idx" ON "ldi_pts" USING btree ("imgs_id");
  CREATE INDEX IF NOT EXISTS "b_ldi_order_idx" ON "b_ldi" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "b_ldi_parent_id_idx" ON "b_ldi" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "b_ldi_path_idx" ON "b_ldi" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_chezquizz_paragraphs_order_idx" ON "_pages_v_blocks_chezquizz_paragraphs" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_chezquizz_paragraphs_parent_id_idx" ON "_pages_v_blocks_chezquizz_paragraphs" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_chezquizz_order_idx" ON "_pages_v_blocks_chezquizz" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_chezquizz_parent_id_idx" ON "_pages_v_blocks_chezquizz" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_chezquizz_path_idx" ON "_pages_v_blocks_chezquizz" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_chezquizz_central_sketch_idx" ON "_pages_v_blocks_chezquizz" USING btree ("central_sketch_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_chezquizz_temple_sketch_idx" ON "_pages_v_blocks_chezquizz" USING btree ("temple_sketch_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_chezquizz_lighthouse_sketch_idx" ON "_pages_v_blocks_chezquizz" USING btree ("lighthouse_sketch_id");
  CREATE INDEX IF NOT EXISTS "_ns_videos_v_order_idx" ON "_ns_videos_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_ns_videos_v_parent_id_idx" ON "_ns_videos_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_ns_videos_v_thumbnail_idx" ON "_ns_videos_v" USING btree ("thumbnail_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_namma_stories_videos_blockssss_order_idx" ON "_pages_v_blocks_namma_stories_videos_blockssss" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_namma_stories_videos_blockssss_parent_id_idx" ON "_pages_v_blocks_namma_stories_videos_blockssss" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_namma_stories_videos_blockssss_path_idx" ON "_pages_v_blocks_namma_stories_videos_blockssss" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_namma_stories_videos_blockssss_winner_thumbnail_idx" ON "_pages_v_blocks_namma_stories_videos_blockssss" USING btree ("winner_thumbnail_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_namma_stories_videos_blockssss_runner_up1_thumbnail_idx" ON "_pages_v_blocks_namma_stories_videos_blockssss" USING btree ("runner_up1_thumbnail_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_namma_stories_videos_blockssss_runner_up2_thumbnail_idx" ON "_pages_v_blocks_namma_stories_videos_blockssss" USING btree ("runner_up2_thumbnail_id");
  CREATE INDEX IF NOT EXISTS "_nsc_epaper_items_v_order_idx" ON "_nsc_epaper_items_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_nsc_epaper_items_v_parent_id_idx" ON "_nsc_epaper_items_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_nsc_epaper_items_v_thumbnail_idx" ON "_nsc_epaper_items_v" USING btree ("thumbnail_id");
  CREATE INDEX IF NOT EXISTS "_nsc_epaper_items_v_popup_image_idx" ON "_nsc_epaper_items_v" USING btree ("popup_image_id");
  CREATE INDEX IF NOT EXISTS "_nsc_news_articles_v_order_idx" ON "_nsc_news_articles_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_nsc_news_articles_v_parent_id_idx" ON "_nsc_news_articles_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_nsc_news_articles_v_thumbnail_idx" ON "_nsc_news_articles_v" USING btree ("thumbnail_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_namma_stories_news_article_section_order_idx" ON "_pages_v_blocks_namma_stories_news_article_section" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_namma_stories_news_article_section_parent_id_idx" ON "_pages_v_blocks_namma_stories_news_article_section" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_namma_stories_news_article_section_path_idx" ON "_pages_v_blocks_namma_stories_news_article_section" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_event_closed_notice_block_order_idx" ON "_pages_v_blocks_event_closed_notice_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_event_closed_notice_block_parent_id_idx" ON "_pages_v_blocks_event_closed_notice_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_event_closed_notice_block_path_idx" ON "_pages_v_blocks_event_closed_notice_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_event_closed_notice_block_bg_decoration_image_idx" ON "_pages_v_blocks_event_closed_notice_block" USING btree ("bg_decoration_image_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_car_rally_block_order_idx" ON "_pages_v_blocks_car_rally_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_car_rally_block_parent_id_idx" ON "_pages_v_blocks_car_rally_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_car_rally_block_path_idx" ON "_pages_v_blocks_car_rally_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_car_rally_block_banner_image_idx" ON "_pages_v_blocks_car_rally_block" USING btree ("banner_image_id");
  CREATE INDEX IF NOT EXISTS "_genz_col1_paras_v_order_idx" ON "_genz_col1_paras_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_genz_col1_paras_v_parent_id_idx" ON "_genz_col1_paras_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_genz_col2_paras_v_order_idx" ON "_genz_col2_paras_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_genz_col2_paras_v_parent_id_idx" ON "_genz_col2_paras_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_namma_stories_gen_z_stage_block_order_idx" ON "_pages_v_blocks_namma_stories_gen_z_stage_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_namma_stories_gen_z_stage_block_parent_id_idx" ON "_pages_v_blocks_namma_stories_gen_z_stage_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_namma_stories_gen_z_stage_block_path_idx" ON "_pages_v_blocks_namma_stories_gen_z_stage_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_sc_benefits_cards_v_order_idx" ON "_sc_benefits_cards_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_sc_benefits_cards_v_parent_id_idx" ON "_sc_benefits_cards_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_sc_benefits_cards_v_card_icon_idx" ON "_sc_benefits_cards_v" USING btree ("card_icon_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_why_join_super_chennai_block_order_idx" ON "_pages_v_blocks_why_join_super_chennai_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_why_join_super_chennai_block_parent_id_idx" ON "_pages_v_blocks_why_join_super_chennai_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_why_join_super_chennai_block_path_idx" ON "_pages_v_blocks_why_join_super_chennai_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_sc_join_steps_v_order_idx" ON "_sc_join_steps_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_sc_join_steps_v_parent_id_idx" ON "_sc_join_steps_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_sc_join_steps_v_step_icon_idx" ON "_sc_join_steps_v" USING btree ("step_icon_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_how_to_join_timeline_block_order_idx" ON "_pages_v_blocks_how_to_join_timeline_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_how_to_join_timeline_block_parent_id_idx" ON "_pages_v_blocks_how_to_join_timeline_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_how_to_join_timeline_block_path_idx" ON "_pages_v_blocks_how_to_join_timeline_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_contact_sales_form_block_order_idx" ON "_pages_v_blocks_contact_sales_form_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_contact_sales_form_block_parent_id_idx" ON "_pages_v_blocks_contact_sales_form_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_contact_sales_form_block_path_idx" ON "_pages_v_blocks_contact_sales_form_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_contact_sales_form_block_hero_image_idx" ON "_pages_v_blocks_contact_sales_form_block" USING btree ("hero_image_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_super_chennai_quiz_block_order_idx" ON "_pages_v_blocks_super_chennai_quiz_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_super_chennai_quiz_block_parent_id_idx" ON "_pages_v_blocks_super_chennai_quiz_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_super_chennai_quiz_block_path_idx" ON "_pages_v_blocks_super_chennai_quiz_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_super_chennai_quiz_block_banner_image_idx" ON "_pages_v_blocks_super_chennai_quiz_block" USING btree ("banner_image_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_super_chennai_quiz_block_powered_by_logo_idx" ON "_pages_v_blocks_super_chennai_quiz_block" USING btree ("powered_by_logo_id");
  CREATE INDEX IF NOT EXISTS "_sc_media_gallery_v_order_idx" ON "_sc_media_gallery_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_sc_media_gallery_v_parent_id_idx" ON "_sc_media_gallery_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_sc_media_gallery_v_image_idx" ON "_sc_media_gallery_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_media_highlights_gallery_block_order_idx" ON "_pages_v_blocks_media_highlights_gallery_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_media_highlights_gallery_block_parent_id_idx" ON "_pages_v_blocks_media_highlights_gallery_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_media_highlights_gallery_block_path_idx" ON "_pages_v_blocks_media_highlights_gallery_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_sc_ai_intro_paras_v_order_idx" ON "_sc_ai_intro_paras_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_sc_ai_intro_paras_v_parent_id_idx" ON "_sc_ai_intro_paras_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_sc_ai_deal_items_v_order_idx" ON "_sc_ai_deal_items_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_sc_ai_deal_items_v_parent_id_idx" ON "_sc_ai_deal_items_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_sc_ai_payoff_items_v_order_idx" ON "_sc_ai_payoff_items_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_sc_ai_payoff_items_v_parent_id_idx" ON "_sc_ai_payoff_items_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_sc_ai_closing_paras_v_order_idx" ON "_sc_ai_closing_paras_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_sc_ai_closing_paras_v_parent_id_idx" ON "_sc_ai_closing_paras_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_a_i_art_challenge_block_order_idx" ON "_pages_v_blocks_a_i_art_challenge_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_a_i_art_challenge_block_parent_id_idx" ON "_pages_v_blocks_a_i_art_challenge_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_a_i_art_challenge_block_path_idx" ON "_pages_v_blocks_a_i_art_challenge_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_arratai_content_order_idx" ON "_pages_v_blocks_arratai_content" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_arratai_content_parent_id_idx" ON "_pages_v_blocks_arratai_content" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_arratai_content_path_idx" ON "_pages_v_blocks_arratai_content" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_ag_items_v_order_idx" ON "_ag_items_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_ag_items_v_parent_id_idx" ON "_ag_items_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_ag_items_v_image_idx" ON "_ag_items_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_b_ag_v_order_idx" ON "_b_ag_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_b_ag_v_parent_id_idx" ON "_b_ag_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_b_ag_v_path_idx" ON "_b_ag_v" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_lets_talk_chennai_block_order_idx" ON "_pages_v_blocks_lets_talk_chennai_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_lets_talk_chennai_block_parent_id_idx" ON "_pages_v_blocks_lets_talk_chennai_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_lets_talk_chennai_block_path_idx" ON "_pages_v_blocks_lets_talk_chennai_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_sc_vol_sections_v_order_idx" ON "_sc_vol_sections_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_sc_vol_sections_v_parent_id_idx" ON "_sc_vol_sections_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_sc_vol_sections_v_image_idx" ON "_sc_vol_sections_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_become_a_volunteer_block_order_idx" ON "_pages_v_blocks_become_a_volunteer_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_become_a_volunteer_block_parent_id_idx" ON "_pages_v_blocks_become_a_volunteer_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_become_a_volunteer_block_path_idx" ON "_pages_v_blocks_become_a_volunteer_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_ldi_pts_v_order_idx" ON "_ldi_pts_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_ldi_pts_v_parent_id_idx" ON "_ldi_pts_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_ldi_pts_v_imgs_idx" ON "_ldi_pts_v" USING btree ("imgs_id");
  CREATE INDEX IF NOT EXISTS "_b_ldi_v_order_idx" ON "_b_ldi_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_b_ldi_v_parent_id_idx" ON "_b_ldi_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_b_ldi_v_path_idx" ON "_b_ldi_v" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "registration_dashboard_updated_at_idx" ON "registration_dashboard" USING btree ("updated_at");
  CREATE INDEX IF NOT EXISTS "registration_dashboard_created_at_idx" ON "registration_dashboard" USING btree ("created_at");
  DO $$ BEGIN
   ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_registration_dashboard_fk" FOREIGN KEY ("registration_dashboard_id") REFERENCES "public"."registration_dashboard"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_registration_dashboard_id_idx" ON "payload_locked_documents_rels" USING btree ("registration_dashboard_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE IF NOT EXISTS "pages_blocks_allevents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_innovate_slider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "eb_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_expanding_brand_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'Expanding <br /> the Brand',
  	"sub_title" varchar DEFAULT 'Beyond salons, Kumaravel has launched',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "am_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_awards_milestones_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"awards_title" varchar DEFAULT 'AWARDS & MILESTONES',
  	"awards_subtitle" varchar DEFAULT 'Kumaravel’s journey is marked by bold bets, social impact, and global recognition',
  	"awards_image_id" integer,
  	"awards_note" varchar DEFAULT 'He’s a sought-after speaker at leadership forums including TechSparks, TiE, CII, and South India Talks OOH (2025 Keynote Speaker).',
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "sl_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item_text" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "sl_categories" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_social_leadership_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_allevents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_innovate_slider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_eb_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_expanding_brand_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"main_title" varchar DEFAULT 'Expanding <br /> the Brand',
  	"sub_title" varchar DEFAULT 'Beyond salons, Kumaravel has launched',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_am_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_awards_milestones_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"awards_title" varchar DEFAULT 'AWARDS & MILESTONES',
  	"awards_subtitle" varchar DEFAULT 'Kumaravel’s journey is marked by bold bets, social impact, and global recognition',
  	"awards_image_id" integer,
  	"awards_note" varchar DEFAULT 'He’s a sought-after speaker at leadership forums including TechSparks, TiE, CII, and South India Talks OOH (2025 Keynote Speaker).',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_sl_content_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"item_text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_sl_categories_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_social_leadership_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_chezquizz_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_chezquizz" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ns_videos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_namma_stories_videos_blockssss" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "nsc_epaper_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "nsc_news_articles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_namma_stories_news_article_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_event_closed_notice_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_car_rally_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "genz_col1_paras" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "genz_col2_paras" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_namma_stories_gen_z_stage_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sc_benefits_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_why_join_super_chennai_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sc_join_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_how_to_join_timeline_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_contact_sales_form_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_super_chennai_quiz_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sc_media_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_media_highlights_gallery_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sc_ai_intro_paras" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sc_ai_deal_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sc_ai_payoff_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sc_ai_closing_paras" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_a_i_art_challenge_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_arratai_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ag_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b_ag" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_lets_talk_chennai_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sc_vol_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_become_a_volunteer_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ldi_pts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b_ldi" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_chezquizz_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_chezquizz" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ns_videos_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_namma_stories_videos_blockssss" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_nsc_epaper_items_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_nsc_news_articles_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_namma_stories_news_article_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_event_closed_notice_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_car_rally_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_genz_col1_paras_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_genz_col2_paras_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_namma_stories_gen_z_stage_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sc_benefits_cards_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_why_join_super_chennai_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sc_join_steps_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_how_to_join_timeline_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_contact_sales_form_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_super_chennai_quiz_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sc_media_gallery_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_media_highlights_gallery_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sc_ai_intro_paras_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sc_ai_deal_items_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sc_ai_payoff_items_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sc_ai_closing_paras_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_a_i_art_challenge_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_arratai_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ag_items_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b_ag_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_lets_talk_chennai_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sc_vol_sections_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_become_a_volunteer_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ldi_pts_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b_ldi_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "registration_dashboard" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_chezquizz_paragraphs" CASCADE;
  DROP TABLE "pages_blocks_chezquizz" CASCADE;
  DROP TABLE "ns_videos" CASCADE;
  DROP TABLE "pages_blocks_namma_stories_videos_blockssss" CASCADE;
  DROP TABLE "nsc_epaper_items" CASCADE;
  DROP TABLE "nsc_news_articles" CASCADE;
  DROP TABLE "pages_blocks_namma_stories_news_article_section" CASCADE;
  DROP TABLE "pages_blocks_event_closed_notice_block" CASCADE;
  DROP TABLE "pages_blocks_car_rally_block" CASCADE;
  DROP TABLE "genz_col1_paras" CASCADE;
  DROP TABLE "genz_col2_paras" CASCADE;
  DROP TABLE "pages_blocks_namma_stories_gen_z_stage_block" CASCADE;
  DROP TABLE "sc_benefits_cards" CASCADE;
  DROP TABLE "pages_blocks_why_join_super_chennai_block" CASCADE;
  DROP TABLE "sc_join_steps" CASCADE;
  DROP TABLE "pages_blocks_how_to_join_timeline_block" CASCADE;
  DROP TABLE "pages_blocks_contact_sales_form_block" CASCADE;
  DROP TABLE "pages_blocks_super_chennai_quiz_block" CASCADE;
  DROP TABLE "sc_media_gallery" CASCADE;
  DROP TABLE "pages_blocks_media_highlights_gallery_block" CASCADE;
  DROP TABLE "sc_ai_intro_paras" CASCADE;
  DROP TABLE "sc_ai_deal_items" CASCADE;
  DROP TABLE "sc_ai_payoff_items" CASCADE;
  DROP TABLE "sc_ai_closing_paras" CASCADE;
  DROP TABLE "pages_blocks_a_i_art_challenge_block" CASCADE;
  DROP TABLE "pages_blocks_arratai_content" CASCADE;
  DROP TABLE "ag_items" CASCADE;
  DROP TABLE "b_ag" CASCADE;
  DROP TABLE "pages_blocks_lets_talk_chennai_block" CASCADE;
  DROP TABLE "sc_vol_sections" CASCADE;
  DROP TABLE "pages_blocks_become_a_volunteer_block" CASCADE;
  DROP TABLE "ldi_pts" CASCADE;
  DROP TABLE "b_ldi" CASCADE;
  DROP TABLE "_pages_v_blocks_chezquizz_paragraphs" CASCADE;
  DROP TABLE "_pages_v_blocks_chezquizz" CASCADE;
  DROP TABLE "_ns_videos_v" CASCADE;
  DROP TABLE "_pages_v_blocks_namma_stories_videos_blockssss" CASCADE;
  DROP TABLE "_nsc_epaper_items_v" CASCADE;
  DROP TABLE "_nsc_news_articles_v" CASCADE;
  DROP TABLE "_pages_v_blocks_namma_stories_news_article_section" CASCADE;
  DROP TABLE "_pages_v_blocks_event_closed_notice_block" CASCADE;
  DROP TABLE "_pages_v_blocks_car_rally_block" CASCADE;
  DROP TABLE "_genz_col1_paras_v" CASCADE;
  DROP TABLE "_genz_col2_paras_v" CASCADE;
  DROP TABLE "_pages_v_blocks_namma_stories_gen_z_stage_block" CASCADE;
  DROP TABLE "_sc_benefits_cards_v" CASCADE;
  DROP TABLE "_pages_v_blocks_why_join_super_chennai_block" CASCADE;
  DROP TABLE "_sc_join_steps_v" CASCADE;
  DROP TABLE "_pages_v_blocks_how_to_join_timeline_block" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_sales_form_block" CASCADE;
  DROP TABLE "_pages_v_blocks_super_chennai_quiz_block" CASCADE;
  DROP TABLE "_sc_media_gallery_v" CASCADE;
  DROP TABLE "_pages_v_blocks_media_highlights_gallery_block" CASCADE;
  DROP TABLE "_sc_ai_intro_paras_v" CASCADE;
  DROP TABLE "_sc_ai_deal_items_v" CASCADE;
  DROP TABLE "_sc_ai_payoff_items_v" CASCADE;
  DROP TABLE "_sc_ai_closing_paras_v" CASCADE;
  DROP TABLE "_pages_v_blocks_a_i_art_challenge_block" CASCADE;
  DROP TABLE "_pages_v_blocks_arratai_content" CASCADE;
  DROP TABLE "_ag_items_v" CASCADE;
  DROP TABLE "_b_ag_v" CASCADE;
  DROP TABLE "_pages_v_blocks_lets_talk_chennai_block" CASCADE;
  DROP TABLE "_sc_vol_sections_v" CASCADE;
  DROP TABLE "_pages_v_blocks_become_a_volunteer_block" CASCADE;
  DROP TABLE "_ldi_pts_v" CASCADE;
  DROP TABLE "_b_ldi_v" CASCADE;
  DROP TABLE "registration_dashboard" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_registration_dashboard_fk";
  
  DROP INDEX IF EXISTS "payload_locked_documents_rels_registration_dashboard_id_idx";
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_allevents" ADD CONSTRAINT "pages_blocks_allevents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_innovate_slider" ADD CONSTRAINT "pages_blocks_innovate_slider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "eb_items" ADD CONSTRAINT "eb_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_expanding_brand_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_expanding_brand_block" ADD CONSTRAINT "pages_blocks_expanding_brand_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "am_items" ADD CONSTRAINT "am_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_awards_milestones_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_awards_milestones_block" ADD CONSTRAINT "pages_blocks_awards_milestones_block_awards_image_id_media_id_fk" FOREIGN KEY ("awards_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_awards_milestones_block" ADD CONSTRAINT "pages_blocks_awards_milestones_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sl_content" ADD CONSTRAINT "sl_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sl_categories"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sl_categories" ADD CONSTRAINT "sl_categories_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "sl_categories" ADD CONSTRAINT "sl_categories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_social_leadership_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "pages_blocks_social_leadership_block" ADD CONSTRAINT "pages_blocks_social_leadership_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_allevents" ADD CONSTRAINT "_pages_v_blocks_allevents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_innovate_slider" ADD CONSTRAINT "_pages_v_blocks_innovate_slider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_eb_items_v" ADD CONSTRAINT "_eb_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_expanding_brand_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_expanding_brand_block" ADD CONSTRAINT "_pages_v_blocks_expanding_brand_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_am_items_v" ADD CONSTRAINT "_am_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_awards_milestones_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_awards_milestones_block" ADD CONSTRAINT "_pages_v_blocks_awards_milestones_block_awards_image_id_media_id_fk" FOREIGN KEY ("awards_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_awards_milestones_block" ADD CONSTRAINT "_pages_v_blocks_awards_milestones_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sl_content_v" ADD CONSTRAINT "_sl_content_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sl_categories_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sl_categories_v" ADD CONSTRAINT "_sl_categories_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_sl_categories_v" ADD CONSTRAINT "_sl_categories_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_social_leadership_block"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  DO $$ BEGIN
   ALTER TABLE "_pages_v_blocks_social_leadership_block" ADD CONSTRAINT "_pages_v_blocks_social_leadership_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION
   WHEN duplicate_object THEN null;
  END $$;
  
  CREATE INDEX IF NOT EXISTS "pages_blocks_allevents_order_idx" ON "pages_blocks_allevents" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_allevents_parent_id_idx" ON "pages_blocks_allevents" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_allevents_path_idx" ON "pages_blocks_allevents" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "pages_blocks_innovate_slider_order_idx" ON "pages_blocks_innovate_slider" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_innovate_slider_parent_id_idx" ON "pages_blocks_innovate_slider" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_innovate_slider_path_idx" ON "pages_blocks_innovate_slider" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "eb_items_order_idx" ON "eb_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "eb_items_parent_id_idx" ON "eb_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_expanding_brand_block_order_idx" ON "pages_blocks_expanding_brand_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_expanding_brand_block_parent_id_idx" ON "pages_blocks_expanding_brand_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_expanding_brand_block_path_idx" ON "pages_blocks_expanding_brand_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "am_items_order_idx" ON "am_items" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "am_items_parent_id_idx" ON "am_items" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_awards_milestones_block_order_idx" ON "pages_blocks_awards_milestones_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_awards_milestones_block_parent_id_idx" ON "pages_blocks_awards_milestones_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_awards_milestones_block_path_idx" ON "pages_blocks_awards_milestones_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "pages_blocks_awards_milestones_block_awards_image_idx" ON "pages_blocks_awards_milestones_block" USING btree ("awards_image_id");
  CREATE INDEX IF NOT EXISTS "sl_content_order_idx" ON "sl_content" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "sl_content_parent_id_idx" ON "sl_content" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "sl_categories_order_idx" ON "sl_categories" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "sl_categories_parent_id_idx" ON "sl_categories" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "sl_categories_image_idx" ON "sl_categories" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_social_leadership_block_order_idx" ON "pages_blocks_social_leadership_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_social_leadership_block_parent_id_idx" ON "pages_blocks_social_leadership_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_social_leadership_block_path_idx" ON "pages_blocks_social_leadership_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_allevents_order_idx" ON "_pages_v_blocks_allevents" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_allevents_parent_id_idx" ON "_pages_v_blocks_allevents" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_allevents_path_idx" ON "_pages_v_blocks_allevents" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_innovate_slider_order_idx" ON "_pages_v_blocks_innovate_slider" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_innovate_slider_parent_id_idx" ON "_pages_v_blocks_innovate_slider" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_innovate_slider_path_idx" ON "_pages_v_blocks_innovate_slider" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_eb_items_v_order_idx" ON "_eb_items_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_eb_items_v_parent_id_idx" ON "_eb_items_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_expanding_brand_block_order_idx" ON "_pages_v_blocks_expanding_brand_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_expanding_brand_block_parent_id_idx" ON "_pages_v_blocks_expanding_brand_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_expanding_brand_block_path_idx" ON "_pages_v_blocks_expanding_brand_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_am_items_v_order_idx" ON "_am_items_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_am_items_v_parent_id_idx" ON "_am_items_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_awards_milestones_block_order_idx" ON "_pages_v_blocks_awards_milestones_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_awards_milestones_block_parent_id_idx" ON "_pages_v_blocks_awards_milestones_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_awards_milestones_block_path_idx" ON "_pages_v_blocks_awards_milestones_block" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_awards_milestones_block_awards_image_idx" ON "_pages_v_blocks_awards_milestones_block" USING btree ("awards_image_id");
  CREATE INDEX IF NOT EXISTS "_sl_content_v_order_idx" ON "_sl_content_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_sl_content_v_parent_id_idx" ON "_sl_content_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_sl_categories_v_order_idx" ON "_sl_categories_v" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_sl_categories_v_parent_id_idx" ON "_sl_categories_v" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_sl_categories_v_image_idx" ON "_sl_categories_v" USING btree ("image_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_social_leadership_block_order_idx" ON "_pages_v_blocks_social_leadership_block" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_social_leadership_block_parent_id_idx" ON "_pages_v_blocks_social_leadership_block" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_social_leadership_block_path_idx" ON "_pages_v_blocks_social_leadership_block" USING btree ("_path");
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "registration_dashboard_id";
  DROP TYPE "public"."enum_sc_benefits_cards_theme_color";
  DROP TYPE "public"."enum_sc_join_steps_theme_color";
  DROP TYPE "public"."enum__sc_benefits_cards_v_theme_color";
  DROP TYPE "public"."enum__sc_join_steps_v_theme_color";`)
}
