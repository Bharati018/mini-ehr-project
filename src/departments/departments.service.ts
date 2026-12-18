import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateDepartmentDto, } from './dto/create-department.dto.js';
import { UpdateDepartmentDto } from './dto/update-department.dto.js';


@Injectable()
export class DepartmentsService {
  constructor(private prisma: PrismaService) {}

  async createDepartment(createDepartmentDto: CreateDepartmentDto) {
    return this.prisma.department.create({
      data: {
        name: createDepartmentDto.name,
        description: createDepartmentDto.description,
      },
    });
  }
  async getAllDepartments() {
  return this.prisma.department.findMany({
    orderBy: {
      createdAt: 'asc',
    },
  });
}
async getDoctorsByDepartment(id: number) {
  return this.prisma.department.findUnique({
    where: {
      id: id,
    },
    include: {
      providers: true,
    },
  });
}
async getDepartmentById(id: number) {
  return this.prisma.department.findUnique({
    where: {
      id: id,
    },
  });
}
async updateDepartment(id: number, data: UpdateDepartmentDto) {
  return this.prisma.department.update({
    where: {
      id: id,
    },
    data: data,
  });
}
async deleteDepartment(id: number) {
  return this.prisma.department.delete({
    where: {
      id: id,
    },
  });
}
}