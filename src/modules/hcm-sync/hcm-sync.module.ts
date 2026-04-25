import { Module } from '@nestjs/common';
import { HcmSyncService } from './services/hcm-sync/hcm-sync.service';
import { HcmSyncController } from './controllers/hcm-sync/hcm-sync.controller';

@Module({
  providers: [HcmSyncService],
  controllers: [HcmSyncController]
})
export class HcmSyncModule {}
