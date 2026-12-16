
import {
  IsString,
  IsNotEmpty,
  IsUUID,
  IsInt,
  IsDateString,
  IsOptional,
  IsIn,
} from 'class-validator';

export class CreateAppointmentDto {
  @IsUUID()
  @IsNotEmpty()
  patientId!: string;

  @IsInt()
  providerId!: number;

  @IsDateString()
  appointmentDate!: string;

  @IsString()
  @IsNotEmpty()
  reason!: string;

  @IsOptional()
  @IsString()
  @IsIn(['SCHEDULED', 'COMPLETED', 'CANCELLED'])
  status?: string;
}
