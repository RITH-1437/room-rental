import { MeterType } from '@room-rental/shared';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { RoomEntity } from '../rooms/room.entity.js';

@Entity('meters')
export class MeterEntity {
  @PrimaryGeneratedColumn({ unsigned: true })
  id!: number;

  @Column({ name: 'room_id', type: 'int', unsigned: true })
  roomId!: number;

  @Column({ type: 'enum', enum: MeterType })
  type!: MeterType;

  @Column({ name: 'serial_number', type: 'varchar', length: 100, nullable: true })
  serialNumber!: string | null;

  @Column({ name: 'unit_price', type: 'decimal', precision: 12, scale: 4 })
  unitPrice!: string;

  @ManyToOne(() => RoomEntity)
  @JoinColumn({ name: 'room_id' })
  room!: RoomEntity;
}
