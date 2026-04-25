import { Controller, Post, Get, Param } from '@nestjs/common';
import { BalanceService } from '../../services/balance/balance.service';

@Controller('balances')
export class BalanceController {
  constructor(private readonly balanceService: BalanceService) {}

  @Post('seed')
  seed() {
    return this.balanceService.seedBalance();
  }

  @Get(':employeeId/:locationId')
  getBalance(
    @Param('employeeId') employeeId: string,
    @Param('locationId') locationId: string,
  ) {
    return this.balanceService.getBalance(employeeId, locationId);
  }
}
