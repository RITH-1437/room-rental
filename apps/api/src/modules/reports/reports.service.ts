import { Injectable, NotImplementedException } from '@nestjs/common';
import type { DashboardSummary } from '@room-rental/shared';

@Injectable()
export class ReportsService {
  async getDashboard(): Promise<DashboardSummary> {
    throw new NotImplementedException();
  }
}
