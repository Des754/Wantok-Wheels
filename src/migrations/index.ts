import * as migration_20261229_030827_initial from './20261229_030827_initial';
import * as migration_20261229_042650_vehicles from './20261229_042650_vehicles';
import * as migration_20261229_054623_vehicle_details from './20261229_054623_vehicle_details';
import * as migration_20261229_063409_registration_fees from './20261229_063409_registration_fees';
import * as migration_20261229_080155_link_listings from './20261229_080155_link_listings';

export const migrations = [
  {
    up: migration_20261229_030827_initial.up,
    down: migration_20261229_030827_initial.down,
    name: '20261229_030827_initial',
  },
  {
    up: migration_20261229_042650_vehicles.up,
    down: migration_20261229_042650_vehicles.down,
    name: '20261229_042650_vehicles',
  },
  {
    up: migration_20261229_054623_vehicle_details.up,
    down: migration_20261229_054623_vehicle_details.down,
    name: '20261229_054623_vehicle_details',
  },
  {
    up: migration_20261229_063409_registration_fees.up,
    down: migration_20261229_063409_registration_fees.down,
    name: '20261229_063409_registration_fees',
  },
  {
    up: migration_20261229_080155_link_listings.up,
    down: migration_20261229_080155_link_listings.down,
    name: '20261229_080155_link_listings'
  },
];
