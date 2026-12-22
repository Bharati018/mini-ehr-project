import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
//import { AppointmentEntity } from ../../appointments/entities/appointment.entity.js';
import { AppointmentEntity } from '../../appointments/entities/appointment.entity.js';
export class PatientEntity {

  @ApiProperty({
    description: 'Unique patient ID',
    example: '921f12c5-a7a2-4054-ba98-ff6bed50d9ef',
  })
  id: string;

  @ApiProperty({
    description: 'Patient first name',
    example: 'Rahul',
  })
  firstName: string;

  @ApiProperty({
    description: 'Patient last name',
    example: 'Sharma',
  })
  lastName: string;

 @ApiProperty({
  description: 'Patient date of birth',
  example: '1998-05-20T00:00:00.000Z',
  type: Date,
  format: 'date-time',
})
dob: Date;

  @ApiProperty({
    description: 'Patient gender',
    example: 'Male',
  })
  gender: string;

  @ApiProperty({
    description: 'Patient phone number',
    example: '9876543210',
  })
  phone: string;

  @ApiPropertyOptional({
    description: 'Patient email address',
    example: 'rahul@example.com',
  })
  email?: string;

 @ApiPropertyOptional({
  description: 'Patient address',
  example: 'Pune',
  nullable: true,
})
address?: string | null;

@ApiProperty({
  description: 'Appointments associated with this patient',
  type: () => [AppointmentEntity],
})
appointments: AppointmentEntity[];
}