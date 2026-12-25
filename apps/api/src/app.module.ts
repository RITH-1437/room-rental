import { resolve } from 'node:path';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter.js';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard.js';
import { RolesGuard } from './common/guards/roles.guard.js';
import { ResponseInterceptor } from './common/interceptors/response.interceptor.js';
import { validateEnv } from './config/env.validation.js';
import { DatabaseModule } from './database/database.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { ExpensesModule } from './modules/expenses/expenses.module.js';
import { InvoicesModule } from './modules/invoices/invoices.module.js';
import { LeasesModule } from './modules/leases/leases.module.js';
import { MetersModule } from './modules/meters/meters.module.js';
import { PaymentsModule } from './modules/payments/payments.module.js';
import { PropertiesModule } from './modules/properties/properties.module.js';
import { ReportsModule } from './modules/reports/reports.module.js';
import { RoomsModule } from './modules/rooms/rooms.module.js';
import { TenantsModule } from './modules/tenants/tenants.module.js';
import { UsersModule } from './modules/users/users.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: resolve(import.meta.dirname, '../../../.env'),
      validate: validateEnv,
    }),
    DatabaseModule,
    AuthModule,
    UsersModule,
    PropertiesModule,
    RoomsModule,
    TenantsModule,
    LeasesModule,
    MetersModule,
    InvoicesModule,
    PaymentsModule,
    ExpensesModule,
    ReportsModule,
  ],
  providers: [
    // Order matters: authenticate first, then check roles.
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
    { provide: APP_FILTER, useClass: AllExceptionsFilter },
    { provide: APP_INTERCEPTOR, useClass: ResponseInterceptor },
  ],
})
export class AppModule {}
