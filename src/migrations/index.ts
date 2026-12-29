import * as migration_20261225_080542_baseline_existing_schema from './20261225_080542_baseline_existing_schema';

export const migrations = [
  {
    up: migration_20261225_080542_baseline_existing_schema.up,
    down: migration_20261225_080542_baseline_existing_schema.down,
    name: '20261225_080542_baseline_existing_schema'
  },
];
