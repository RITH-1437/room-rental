import { type Invoice, InvoiceStatus } from '@room-rental/shared';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('invoices')
export class InvoiceEntity implements Invoice {
  @PrimaryGeneratedColumn({ unsigned: true })
  id!: number;

  @Column({ name: 'lease_id', type: 'int', unsigned: true })
  leaseId!: number;

  @Column({ name: 'invoice_number', type: 'varchar', length: 30 })
  invoiceNumber!: string;

  @Column({ name: 'period_start', type: 'date' })
  periodStart!: string;

  @Column({ name: 'period_end', type: 'date' })
  periodEnd!: string;

  @Column({ name: 'due_date', type: 'date' })
  dueDate!: string;

  @Column({ name: 'total_amount', type: 'decimal', precision: 12, scale: 2 })
  totalAmount!: string;

  @Column({ type: 'enum', enum: InvoiceStatus })
  status!: InvoiceStatus;
}
