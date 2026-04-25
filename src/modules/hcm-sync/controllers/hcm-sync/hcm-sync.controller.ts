import { Controller, Get, Query } from '@nestjs/common';

@Controller('mock-hcm')
export class HcmSyncController {
  @Get('validate')
  validate(@Query('days') days: number) {
    if (days > 10) {
      return {
        valid: false,
        message: 'Insufficient balance in HCM',
      };
    }

    return {
      valid: true,
    };
  }
}
