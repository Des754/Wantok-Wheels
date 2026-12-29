import * as migration_20261229_030827_initial from './20261229_030827_initial';

export const migrations = [
  {
    up: migration_20261229_030827_initial.up,
    down: migration_20261229_030827_initial.down,
    name: '20261229_030827_initial'
  },
];
