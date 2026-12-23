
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
//import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { ApiBearerAuth,ApiOperation,ApiTags,ApiParam,ApiQuery, } from '@nestjs/swagger';
//import { ApiOperation } from '@nestjs/swagger';
//import { ApiTags } from '@nestjs/swagger';
import { ApiOkResponse } from '@nestjs/swagger';
import { PatientEntity } from './entities/patient.entity.js';
import { SessionAuthGuard } from '../auth/guards/session-auth/session-auth.guard.js';

@Controller('patients')
@ApiTags('patients')
//@UseGuards(AuthGuard)
@UseGuards(SessionAuthGuard)
export class PatientsController {
  constructor(
    private readonly patientsService: PatientsService,
  ) {}

@UseGuards(SessionAuthGuard)
@Get()
@ApiOperation({
  summary: 'Get all patients',
  description: 'Fetch all registered patients from the database. JWT authentication is required.',
})
@ApiOkResponse({
  description: 'Patients fetched successfully',
  type: PatientEntity,
  isArray: true,
})
@ApiBearerAuth()
getAllPatients() {
  return this.patientsService.getAllPatients();
}

  @Post()
  @ApiBearerAuth()
  createPatient(@Body() data: CreatePatientDto) {
    return this.patientsService.createPatient(data);
  }

  @Get('filter')
  @ApiBearerAuth()
  @ApiOperation({
  summary: 'Filter patients by gender',
})
@ApiQuery({
  name: 'gender',
  required: true,
  type: String,
  example: 'MALE',
  description: 'Filter patients by gender',
})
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
  @ApiBearerAuth()
  @UseInterceptors(PatientResponseInterceptor)
  @ApiOperation({
  summary: 'Get patient by ID',
})
@ApiParam({
  name: 'id',
  description: 'Patient UUID',
  example: '921f12c5-a7a2-4054-ba98-ff6bed50d9ef',
})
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

