import * as migration_20261016_115600_add_event_registration_submissions from './20261016_115600_add_event_registration_submissions';
import * as migration_20261027_074843 from './20261027_074843';
import * as migration_20261027_075307 from './20261027_075307';
import * as migration_20261027_114256 from './20261027_114256';
import * as migration_20261209_023232 from './20261209_023232';
import * as migration_20261219_051800 from './20261219_051800';
import * as migration_20261221_064916_add_social_reel_slider_fallback_images from './20261221_064916_add_social_reel_slider_fallback_images';
import * as migration_20261221_065435_add_missing_fallback_images_table from './20261221_065435_add_missing_fallback_images_table';
import * as migration_20261224_084542_add_live_pages_schema from './20261224_084542_add_live_pages_schema';

export const migrations = [
  {
    up: migration_20261016_115600_add_event_registration_submissions.up,
    down: migration_20261016_115600_add_event_registration_submissions.down,
    name: '20261016_115600_add_event_registration_submissions',
  },
  {
    up: migration_20261027_074843.up,
    down: migration_20261027_074843.down,
    name: '20261027_074843',
  },
  {
    up: migration_20261027_075307.up,
    down: migration_20261027_075307.down,
    name: '20261027_075307',
  },
  {
    up: migration_20261027_114256.up,
    down: migration_20261027_114256.down,
    name: '20261027_114256',
  },
  {
    up: migration_20261209_023232.up,
    down: migration_20261209_023232.down,
    name: '20261209_023232',
  },
  {
    up: migration_20261219_051800.up,
    down: migration_20261219_051800.down,
    name: '20261219_051800',
  },
  {
    up: migration_20261221_064916_add_social_reel_slider_fallback_images.up,
    down: migration_20261221_064916_add_social_reel_slider_fallback_images.down,
    name: '20261221_064916_add_social_reel_slider_fallback_images',
  },
  {
    up: migration_20261221_065435_add_missing_fallback_images_table.up,
    down: migration_20261221_065435_add_missing_fallback_images_table.down,
    name: '20261221_065435_add_missing_fallback_images_table',
  },
  {
    up: migration_20261224_084542_add_live_pages_schema.up,
    down: migration_20261224_084542_add_live_pages_schema.down,
    name: '20261224_084542_add_live_pages_schema'
  },
];
