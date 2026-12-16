
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateAppointmentDto } from './dto/create-appointment.dto.js';

@Injectable()
export class AppointmentsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  // Get all appointments
  async getAllAppointments() {
    return this.prisma.appointment.findMany({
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

  // Create a new appointment
  async createAppointment(data: CreateAppointmentDto) {
    return this.prisma.appointment.create({
      data: {
        patientId: data.patientId,
        providerId: data.providerId,
        appointmentDate: new Date(data.appointmentDate),
        reason: data.reason,
        status: data.status,
      },
      include: {
        patient: true,
        provider: true,
      },
    });
  }
}
