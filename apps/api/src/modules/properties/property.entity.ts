import type { Property } from '@room-rental/shared';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('properties')
export class PropertyEntity implements Property {
  @PrimaryGeneratedColumn({ unsigned: true })
  id!: number;

  @Column({ name: 'owner_id', type: 'int', unsigned: true })
  ownerId!: number;

  @Column({ type: 'varchar', length: 150 })
  name!: string;

  @Column({ type: 'varchar', length: 500 })
  address!: string;
}
