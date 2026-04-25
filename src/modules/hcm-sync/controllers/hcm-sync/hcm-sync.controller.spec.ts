import { Test, TestingModule } from '@nestjs/testing';
import { HcmSyncController } from './hcm-sync.controller';

describe('HcmSyncController', () => {
  let controller: HcmSyncController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HcmSyncController],
    }).compile();

    controller = module.get<HcmSyncController>(HcmSyncController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
