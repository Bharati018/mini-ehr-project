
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
