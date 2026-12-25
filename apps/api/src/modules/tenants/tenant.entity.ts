import type { Tenant } from '@room-rental/shared';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tenants')
export class TenantEntity implements Tenant {
  @PrimaryGeneratedColumn({ unsigned: true })
  id!: number;

  @Column({ name: 'full_name', type: 'varchar', length: 150 })
  fullName!: string;

  @Column({ type: 'varchar', length: 30 })
  phone!: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email!: string | null;

  @Column({ name: 'id_number', type: 'varchar', length: 50, nullable: true })
  idNumber!: string | null;
}
