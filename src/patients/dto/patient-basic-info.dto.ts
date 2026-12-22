import { PickType } from '@nestjs/swagger';
import { CreatePatientDto } from './create-patient.dto.js';

export class PatientBasicInfoDto extends PickType(
  CreatePatientDto,
  ['firstName', 'lastName', 'email'] as const,
) {}