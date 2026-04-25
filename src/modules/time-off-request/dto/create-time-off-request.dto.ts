import { IsString, IsInt, Min } from 'class-validator';

export class CreateTimeOffRequestDto {
  @IsString()
  employeeId!: string;

  @IsString()
  locationId!: string;

  @IsInt()
  @Min(1)
  requestedDays!: number;
}
