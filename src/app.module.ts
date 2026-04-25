import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseConfig } from './config/database.config';
import { BalanceModule } from './modules/balance/balance.module';
import { TimeOffRequestModule } from './modules/time-off-request/time-off-request.module';
import { HcmSyncModule } from './modules/hcm-sync/hcm-sync.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(databaseConfig),
    BalanceModule,
    TimeOffRequestModule,
    HcmSyncModule,
  ],
})
export class AppModule {}
