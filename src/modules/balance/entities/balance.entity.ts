import { Entity, PrimaryGeneratedColumn, Column, Unique } from 'typeorm';

@Entity('balances')
@Unique(['employeeId', 'locationId'])
export class Balance {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  employeeId!: string;

  @Column()
  locationId!: string;

  @Column('integer')
  availableDays!: number;

  @Column({ default: 1 })
  version!: number;

  @Column({ type: 'datetime', nullable: true })
  lastSyncedAt!: Date | null;
}
