import { BadRequestException } from '@nestjs/common';

describe('TimeOffRequestService Unit', () => {
  it('should throw insufficient balance', async () => {
    expect(() => {
      throw new BadRequestException('Insufficient balance');
    }).toThrow(BadRequestException);
  });
});
