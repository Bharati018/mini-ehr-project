
import { Injectable, NotFoundException,BadRequestException, } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePatientDto } from './dto/create-patient.dto.js';


@Injectable()
export class PatientsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async getAllPatients() {
  return this.prisma.patient.findMany({
    include: {
      appointments: true,
    },
  });
}

  async createPatient(data: CreatePatientDto) {

  const dob = new Date(data.dob);

  if (dob > new Date()) {
    throw new BadRequestException(
      'Date of birth cannot be in the future',
    );
  }

  return this.prisma.patient.create({
    data: {
      firstName: data.firstName,
      lastName: data.lastName,
      dob: dob,
      gender: data.gender,
      phone: data.phone,
      email: data.email,
      address: data.address,
    },
  });
}

async getPatientById(id: string) {
  const patient = await this.prisma.patient.findUnique({
    where: {
      id: id,
    },
  });

  if (!patient) {
    throw new NotFoundException('Patient not found');
  }

  return patient;
}


async searchPatients(name: string) {
  return this.prisma.patient.findMany({
    where: {
      OR: [
        {
          firstName: {
            contains: name,
            mode: 'insensitive',
          },
        },
        {
          lastName: {
            contains: name,
            mode: 'insensitive',
          },
        },
      ],
    },
  });
}

async getPatientsByGender(gender: string) {
  return this.prisma.patient.findMany({
    where: {
      gender: gender,
    },
  });
}
async getPatientsWithPagination(page: number, limit: number) {
  const skip = (page - 1) * limit;

  const [patients, total] = await Promise.all([
    this.prisma.patient.findMany({
      skip: skip,
      take: limit,
        orderBy: {
        createdAt: 'asc',
      },
    }),

    this.prisma.patient.count(),
  ]);

  return {
    data: patients,
    total: total,
    page: page,
    limit: limit,
    totalPages: Math.ceil(total / limit),
  };
}
async getMyDetails() {
  return this.prisma.patient.findMany();
}
async deletePatient(id: string) {
  const patient = await this.prisma.patient.findUnique({
    where: {
      id: id,
    },
  });

  if (!patient) {
    throw new NotFoundException('Patient not found');
  }

  return this.prisma.patient.delete({
    where: {
      id: id,
    },
  });
}
}
