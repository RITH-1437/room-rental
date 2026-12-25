import { Controller, Get } from '@nestjs/common';
import type { DashboardSummary } from '@room-rental/shared';
import { ReportsService } from './reports.service.js';

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('dashboard')
  getDashboard(): Promise<DashboardSummary> {
    return this.reportsService.getDashboard();
  }
}
