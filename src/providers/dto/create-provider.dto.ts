
import {
  IsString,
  IsNotEmpty,
  IsEmail,
IsInt,
IsOptional,
} from 'class-validator';

export class CreateProviderDto {
  @IsString()
  @IsNotEmpty()
  firstName!: string;

  @IsString()
  @IsNotEmpty()
  lastName!: string;

  @IsString()
  @IsNotEmpty()
  specialization!: string;

  @IsString()
  @IsNotEmpty()
  phone!: string;

  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @IsInt()
@IsOptional()
departmentId?: number;
}
