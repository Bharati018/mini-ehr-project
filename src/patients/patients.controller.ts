
import { Body, Controller, Get, Post,Param,Query,Delete,UseGuards, UseInterceptors,} from '@nestjs/common';
import { PatientsService } from './patients.service.js';
import { CreatePatientDto } from './dto/create-patient.dto.js';
//import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '../common/guards/auth.guard.js';
import { RoleGuard } from '../common/guards/role.guard.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { PatientResponseInterceptor }
from '../common/interceptors/patient-response.interceptor.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';
//import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';


@Controller('patients')
@UseGuards(AuthGuard)
export class PatientsController {
  constructor(
    private readonly patientsService: PatientsService,
  ) {}

    @UseGuards(JwtAuthGuard)
  @Get()
   getAllPatients() {
    return this.patientsService.getAllPatients();
  }

  @Post()
  createPatient(@Body() data: CreatePatientDto) {
    return this.patientsService.createPatient(data);
  }

  @Get('filter')
getPatientsByGender(@Query('gender') gender: string) {
  return this.patientsService.getPatientsByGender(gender);
}
@Get('my-details')
@UseGuards(AuthGuard, RoleGuard)
@Roles('PATIENT')
getMyDetails() {
  return this.patientsService.getAllPatients();
}
@Get('profile')
getProfile(@CurrentUser() user: any) {
  return user;
}
@Get('search')
searchPatients(@Query('name') name: string) {
  return this.patientsService.searchPatients(name);
}
@Get('pagination')
getPatientsWithPagination(
  @Query('page') page: string,
  @Query('limit') limit: string,
) {
  return this.patientsService.getPatientsWithPagination(
    Number(page) || 1,
    Number(limit) || 10,
  );
}

  @Get(':id')
  @UseInterceptors(PatientResponseInterceptor)
getPatientById(@Param('id') id: string) {
  return this.patientsService.getPatientById(id);
}


@Delete(':id')
@UseGuards(RoleGuard)
@Roles('ADMIN')
deletePatient(@Param('id') id: string) {
  return this.patientsService.deletePatient(id);
}



}

