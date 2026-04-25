import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Balance } from '../../entities/balance.entity';
import { Repository } from 'typeorm';

@Injectable()
export class BalanceService {
  constructor(
    @InjectRepository(Balance)
    private readonly balanceRepo: Repository<Balance>,
  ) {}

  async seedBalance() {
    const existing = await this.balanceRepo.findOne({
      where: {
        employeeId: 'EMP001',
        locationId: 'LOC001',
      },
    });

    if (existing) {
      return existing;
    }

    return this.balanceRepo.save({
      employeeId: 'EMP001',
      locationId: 'LOC001',
      availableDays: 10,
      version: 1,
    });
  }

  async getBalance(employeeId: string, locationId: string) {
    return this.balanceRepo.findOne({
      where: { employeeId, locationId },
    });
  }
}
