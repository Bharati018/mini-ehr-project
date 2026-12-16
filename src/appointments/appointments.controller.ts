
import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { AppointmentsService } from './appointments.service.js';

@Controller('appointments')
export class AppointmentsController {
  constructor(
    private readonly appointmentsService: AppointmentsService,
  ) {}

  @Get()
  getAllAppointments() {
    return this.appointmentsService.getAllAppointments();
  }
  @Get(':id')
getAppointmentById(
  @Param('id', ParseIntPipe) id: number,
) {
  return this.appointmentsService.getAppointmentById(id);
}
}
