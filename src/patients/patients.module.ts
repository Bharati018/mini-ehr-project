
import { Module } from '@nestjs/common';
import { PatientsController } from './patients.controller.js';
import { PatientsService } from './patients.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { AuthGuard } from '../common/guards/auth.guard.js';
import { RoleGuard } from '../common/guards/role.guard.js';

@Module({
  imports: [PrismaModule],
  controllers: [PatientsController],
  providers: [PatientsService,
    AuthGuard,
    RoleGuard,
  ],
})
export class PatientsModule {}
