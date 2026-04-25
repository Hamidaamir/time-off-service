import { Test, TestingModule } from '@nestjs/testing';
import { HcmSyncService } from './hcm-sync.service';

describe('HcmSyncService', () => {
  let service: HcmSyncService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [HcmSyncService],
    }).compile();

    service = module.get<HcmSyncService>(HcmSyncService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
