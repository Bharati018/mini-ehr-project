import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import { EmergencyContactDto } from './emergency-contact.dto.js';

export class CreatePatientWithContactDto {
  @ApiProperty({
    type: () => EmergencyContactDto,
  })
  @ValidateNested()
  @Type(() => EmergencyContactDto)
  emergencyContact: EmergencyContactDto;
}