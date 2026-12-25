import type { Expense } from '@room-rental/shared';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('expenses')
export class ExpenseEntity implements Expense {
  @PrimaryGeneratedColumn({ unsigned: true })
  id!: number;

  @Column({ name: 'property_id', type: 'int', unsigned: true })
  propertyId!: number;

  @Column({ type: 'varchar', length: 100 })
  category!: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  description!: string | null;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  amount!: string;

  @Column({ name: 'expense_date', type: 'date' })
  expenseDate!: string;
}
