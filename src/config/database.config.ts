import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Balance } from '../modules/balance/entities/balance.entity';
import { TimeOffRequest } from '../modules/time-off-request/entities/time-off-request.entity';

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'sqlite',
  database: 'timeoff.db',
  entities: [Balance, TimeOffRequest],
  synchronize: true,
};
