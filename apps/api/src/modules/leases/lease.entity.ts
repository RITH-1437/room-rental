import { LeaseStatus } from '@room-rental/shared';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { RoomEntity } from '../rooms/room.entity.js';
import { TenantEntity } from '../tenants/tenant.entity.js';

@Entity('leases')
export class LeaseEntity {
  @PrimaryGeneratedColumn({ unsigned: true })
  id!: number;

  @Column({ name: 'room_id', type: 'int', unsigned: true })
  roomId!: number;

  @Column({ name: 'tenant_id', type: 'int', unsigned: true })
  tenantId!: number;

  @Column({ name: 'start_date', type: 'date' })
  startDate!: string;

  @Column({ name: 'end_date', type: 'date', nullable: true })
  endDate!: string | null;

  @Column({ name: 'monthly_rent', type: 'decimal', precision: 12, scale: 2 })
  monthlyRent!: string;

  @Column({ name: 'deposit_amount', type: 'decimal', precision: 12, scale: 2 })
  depositAmount!: string;

  @Column({ type: 'enum', enum: LeaseStatus })
  status!: LeaseStatus;

  @ManyToOne(() => RoomEntity)
  @JoinColumn({ name: 'room_id' })
  room!: RoomEntity;

  @ManyToOne(() => TenantEntity)
  @JoinColumn({ name: 'tenant_id' })
  tenant!: TenantEntity;
}
