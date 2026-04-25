import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TimeOffRequest } from './entities/time-off-request.entity';
import { Balance } from '../balance/entities/balance.entity';
import { TimeOffRequestService } from './services/time-off-request/time-off-request.service';
import { TimeOffRequestController } from './controllers/time-off-request/time-off-request.controller';

@Module({
  imports: [TypeOrmModule.forFeature([TimeOffRequest, Balance])],
  providers: [TimeOffRequestService],
  controllers: [TimeOffRequestController],
})
export class TimeOffRequestModule {}
