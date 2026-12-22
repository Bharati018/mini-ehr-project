
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsOptional,
  IsDateString,
  IsIn,
  IsEnum,
} from 'class-validator';
export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  OTHER = 'OTHER',
}

export class CreatePatientDto {
  @ApiProperty({
    example: 'Rahul',
    description: 'Patient first name',
  })
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @ApiProperty({
    example: 'Sharma',
    description: 'Patient last name',
  })
  @IsString()
  @IsNotEmpty()
  lastName: string;

  @ApiProperty({
    example: '1998-05-15',
    description: 'Patient date of birth',
  })
  @IsDateString()
  dob: string;

 @ApiProperty({
  example: Gender.MALE,
  description: 'Gender of the patient',
  enum: Gender,
})
@IsEnum(Gender)
gender: Gender;

  @ApiProperty({
    example: '9876543210',
    description: 'Patient phone number',
  })
  @IsString()
  @IsNotEmpty()
  phone: string;

  @ApiPropertyOptional({
    example: 'rahul@gmail.com',
    description: 'Patient email address',
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({
    example: 'Pune, Maharashtra',
    description: 'Patient residential address',
  })
  @IsOptional()
  @IsString()
  address?: string;
}
