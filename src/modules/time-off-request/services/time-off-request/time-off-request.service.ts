import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TimeOffRequest } from '../../entities/time-off-request.entity';
import { Repository } from 'typeorm';
import { Balance } from '../../../balance/entities/balance.entity';
import { CreateTimeOffRequestDto } from '../../dto/create-time-off-request.dto';

@Injectable()
export class TimeOffRequestService {
  constructor(
    @InjectRepository(TimeOffRequest)
    private readonly requestRepo: Repository<TimeOffRequest>,

    @InjectRepository(Balance)
    private readonly balanceRepo: Repository<Balance>,
  ) {}

  async create(dto: CreateTimeOffRequestDto) {
    const balance = await this.balanceRepo.findOne({
      where: {
        employeeId: dto.employeeId,
        locationId: dto.locationId,
      },
    });

    if (!balance) {
      throw new BadRequestException('Balance not found');
    }

    if (balance.availableDays < dto.requestedDays) {
      throw new BadRequestException('Insufficient balance');
    }

    balance.availableDays -= dto.requestedDays;
    balance.version += 1;

    await this.balanceRepo.save(balance);

    const request = this.requestRepo.create({
      ...dto,
      status: 'PENDING',
    });

    return this.requestRepo.save(request);
  }
}
