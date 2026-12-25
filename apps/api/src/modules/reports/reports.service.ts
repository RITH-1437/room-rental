import { Injectable } from '@nestjs/common';
import { type DashboardSummary, InvoiceStatus, LeaseStatus, RoomStatus } from '@room-rental/shared';
import { DataSource } from 'typeorm';

const UNPAID_STATUSES = [InvoiceStatus.ISSUED, InvoiceStatus.PARTIALLY_PAID, InvoiceStatus.OVERDUE];

@Injectable()
export class ReportsService {
  constructor(private readonly dataSource: DataSource) {}

  async getDashboard(): Promise<DashboardSummary> {
    // Months start at midnight in the server's timezone.
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const nextMonthStart = new Date(now.getFullYear(), now.getMonth() + 1, 1);

    const [summary] = await this.dataSource.query<[Record<keyof DashboardSummary, string>]>(
      `SELECT
        (SELECT COUNT(*) FROM rooms) AS totalRooms,
        (SELECT COUNT(*) FROM rooms WHERE status = ?) AS occupiedRooms,
        (SELECT COUNT(*) FROM leases WHERE status = ?) AS activeLeases,
        (SELECT COALESCE(SUM(i.total_amount - COALESCE(p.paid, 0)), 0)
          FROM invoices i
          LEFT JOIN (SELECT invoice_id, SUM(amount) AS paid FROM payments GROUP BY invoice_id) p
            ON p.invoice_id = i.id
          WHERE i.status IN (?)) AS outstandingAmount,
        (SELECT COALESCE(SUM(amount), 0) FROM payments
          WHERE paid_at >= ? AND paid_at < ?) AS collectedThisMonth,
        (SELECT COALESCE(SUM(amount), 0) FROM expenses
          WHERE expense_date >= ? AND expense_date < ?) AS expensesThisMonth`,
      [
        RoomStatus.OCCUPIED,
        LeaseStatus.ACTIVE,
        UNPAID_STATUSES,
        monthStart,
        nextMonthStart,
        toDateString(monthStart),
        toDateString(nextMonthStart),
      ],
    );
    // The driver returns COUNT as a string. Money stays a string on purpose.
    return {
      ...summary,
      totalRooms: Number(summary.totalRooms),
      occupiedRooms: Number(summary.occupiedRooms),
      activeLeases: Number(summary.activeLeases),
    };
  }
}

/** The local calendar date as YYYY-MM-DD. */
function toDateString(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}
