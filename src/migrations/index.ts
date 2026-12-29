import * as migration_20261229_030827_initial from './20261229_030827_initial';
import * as migration_20261229_042650_vehicles from './20261229_042650_vehicles';

export const migrations = [
  {
    up: migration_20261229_030827_initial.up,
    down: migration_20261229_030827_initial.down,
    name: '20261229_030827_initial',
  },
  {
    up: migration_20261229_042650_vehicles.up,
    down: migration_20261229_042650_vehicles.down,
    name: '20261229_042650_vehicles'
  },
];
