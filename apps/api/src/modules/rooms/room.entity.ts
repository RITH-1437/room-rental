import { RoomStatus } from '@room-rental/shared';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { PropertyEntity } from '../properties/property.entity.js';

@Entity('rooms')
export class RoomEntity {
  @PrimaryGeneratedColumn({ unsigned: true })
  id!: number;

  @Column({ name: 'property_id', type: 'int', unsigned: true })
  propertyId!: number;

  @Column({ name: 'room_number', type: 'varchar', length: 30 })
  roomNumber!: string;

  @Column({ name: 'monthly_rent', type: 'decimal', precision: 12, scale: 2 })
  monthlyRent!: string;

  @Column({ type: 'enum', enum: RoomStatus })
  status!: RoomStatus;

  @ManyToOne(() => PropertyEntity)
  @JoinColumn({ name: 'property_id' })
  property!: PropertyEntity;
}
