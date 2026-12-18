import {
  IsString,
  IsNotEmpty,
  IsUUID,
  IsInt,
  IsDateString,
  IsOptional,
  IsIn,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateAppointmentDto {
  @IsUUID()
  @IsNotEmpty()
  patientId!: string;

  @Type(() => Number)
  @IsInt()
  providerId!: number;

  @IsDateString()
  appointmentDate!: string;

  @IsString()
  @IsNotEmpty()
  reason!: string;

  @IsOptional()
  @IsString()
  @IsIn(['SCHEDULED', 'CONFIRMED', 'COMPLETED', 'CANCELLED'])
  status?: string;
}