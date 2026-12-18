
import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { AppointmentsService } from './appointments.service.js';
import { CreateAppointmentDto } from './dto/create-appointment.dto.js';

@Controller('appointments')
export class AppointmentsController {
  constructor(
    private readonly appointmentsService: AppointmentsService,
  ) {}

  @Get()
  getAllAppointments() {
    return this.appointmentsService.getAllAppointments();
  }
  @Get('doctor')
getAppointmentsByDoctorId(@Query('providerId') providerId: string) {
  return this.appointmentsService.getAppointmentsByDoctorId(
    Number(providerId),
  );
}
@Post()
createAppointment(@Body() data: CreateAppointmentDto) {
  return this.appointmentsService.createAppointment(data);
}
  @Get(':id')
getAppointmentById(
  @Param('id', ParseIntPipe) id: number,
) {
  return this.appointmentsService.getAppointmentById(id);
}
}
