import { Body, Controller, Post } from '@nestjs/common';
import { TimeOffRequestService } from '../../services/time-off-request/time-off-request.service';
import { CreateTimeOffRequestDto } from '../../dto/create-time-off-request.dto';

@Controller('time-off-requests')
export class TimeOffRequestController {
  constructor(private readonly service: TimeOffRequestService) {}

  @Post()
  create(@Body() dto: CreateTimeOffRequestDto) {
    return this.service.create(dto);
  }
}
