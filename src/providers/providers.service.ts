
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProviderDto } from './dto/create-provider.dto.js';

@Injectable()
export class ProvidersService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  // Get all providers
  async getAllProviders() {
    return this.prisma.provider.findMany();
  }

  // Create provider
 async createProvider(data: CreateProviderDto) {
  return this.prisma.provider.create({
    data: {
      firstName: data.firstName,
      lastName: data.lastName,
      specialization: data.specialization,
      phone: data.phone,
      email: data.email,
      departmentId: data.departmentId,
    },
  });
}
async searchProviders(name: string) {
  return this.prisma.provider.findMany({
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
async getProvidersBySpecialization(specialization: string) {
  return this.prisma.provider.findMany({
    where: {
      specialization: {
        equals: specialization,
        mode: 'insensitive',
      },
    },
  });
}
async getProvidersByDepartment(departmentId: number) {
  return this.prisma.provider.findMany({
    where: {
      departmentId: departmentId,
    },
    include: {
      department: true,
    },
  });
}

  // Get provider by ID
  async getProviderById(id: number) {
    return this.prisma.provider.findUnique({
      where: {
        id: id,
      },
    });
  }
}
