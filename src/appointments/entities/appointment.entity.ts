import { ApiProperty } from '@nestjs/swagger';

export class AppointmentEntity {
  @ApiProperty({
    example: 1,
    description: 'Unique appointment ID',
  })
  id: number;

  @ApiProperty({
    example: '2026-12-25T10:00:00.000Z',
    type: Date,
    format: 'date-time',
  })
  appointmentDate: Date;

  @ApiProperty({
    example: 'Regular checkup',
  })
  reason: string;

  @ApiProperty({
    example: 'SCHEDULED',
  })
  status: string;
}