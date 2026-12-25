import { Role, type User } from '@room-rental/shared';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users')
export class UserEntity implements User {
  @PrimaryGeneratedColumn({ unsigned: true })
  id!: number;

  @Column({ type: 'varchar', length: 255 })
  email!: string;

  /** Never selected by default, so it can't leak into a response. */
  @Column({ name: 'password_hash', type: 'varchar', length: 255, select: false })
  passwordHash!: string;

  @Column({ name: 'full_name', type: 'varchar', length: 150 })
  fullName!: string;

  @Column({ type: 'enum', enum: Role })
  role!: Role;

  @Column({ name: 'is_active', type: 'boolean' })
  isActive!: boolean;
}
