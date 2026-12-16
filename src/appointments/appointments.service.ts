
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class AppointmentsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async getAllAppointments() {
    return await this.prisma.appointment.findMany({
      include: {
        patient: true,
        provider: true,
      },
    });
  }
  async getAppointmentById(id: number) {
  return this.prisma.appointment.findUnique({
    where: {
      id: id,
    },
    include: {
      patient: true,
      provider: true,
    },
  });
}
}
