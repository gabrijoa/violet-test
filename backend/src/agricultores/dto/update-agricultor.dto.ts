import {
  IsString,
  IsDateString,
  IsOptional,
  IsPhoneNumber,
  IsBoolean,
} from 'class-validator';

export class updateAgricultorDto {
  @IsOptional()
  @IsString()
  fullName?: string;

  @IsOptional()
  @IsDateString()
  birthDate?: Date;

  @IsOptional()
  @IsString()
  @IsPhoneNumber('BR')
  phone?: string;

  @IsOptional()
  @IsBoolean()
  active?: boolean;
}