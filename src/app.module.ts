
import {
  Module,
  NestModule,
  MiddlewareConsumer,
} from '@nestjs/common';

import { PatientsModule } from './patients/patients.module.js';
import { ProvidersModule } from './providers/providers.module.js';
import { AppointmentsModule } from './appointments/appointments.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { DepartmentsModule } from './departments/departments.module.js';

import { LoggerMiddleware } from './common/middleware/logger.middleware.js';

@Module({
  imports: [
    PatientsModule,
    ProvidersModule,
    AppointmentsModule,
    PrismaModule,
    AuthModule,
    DepartmentsModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes('*');
  }
}
