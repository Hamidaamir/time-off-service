import { Test, TestingModule } from '@nestjs/testing';
import { TimeOffRequestService } from './time-off-request.service';

describe('TimeOffRequestService', () => {
  let service: TimeOffRequestService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TimeOffRequestService],
    }).compile();

    service = module.get<TimeOffRequestService>(TimeOffRequestService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
