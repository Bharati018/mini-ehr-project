
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateAppointmentDto } from './dto/create-appointment.dto.js';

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
  async getAppointmentsByDoctorId(providerId: number) {
  return this.prisma.appointment.findMany({
    where: {
      providerId: providerId,
    },
    include: {
      patient: true,
      provider: true,
    },
    orderBy: {
      appointmentDate: 'asc',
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
async createAppointment(data: CreateAppointmentDto) {
  return this.prisma.appointment.create({
    data: {
      patientId: data.patientId,
      providerId: data.providerId,
      appointmentDate: new Date(data.appointmentDate),
      reason: data.reason,
      status: data.status ?? 'SCHEDULED',
    },
    include: {
      patient: true,
      provider: true,
    },
  });
}
}
