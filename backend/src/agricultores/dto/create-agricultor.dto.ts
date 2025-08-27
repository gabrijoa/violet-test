import {
  IsString,
  IsNotEmpty,
  IsDateString,
  IsOptional,
  IsPhoneNumber,
  Matches,
} from 'class-validator';
import { cpf } from 'cpf-cnpj-validator';

export class CreateAgricultorDto {
  @IsString()
  @IsNotEmpty({ message: 'O nome completo é obrigatório.' })
  fullName: string;

  @IsString()
  @IsNotEmpty({ message: 'O CPF é obrigatório' })
  @Matches(/^\d{11}$/, { message: 'O CPF deve conter apenas 11 números.' })
  cpf: string;

  @IsOptional()
  @IsDateString(
    {},
    { message: 'A data de nascimento deve ser uma data válida.' },
  )
  birthDate?: Date;

  @IsOptional()
  @IsString()
  @IsPhoneNumber('BR', { message: 'O número de telefone é inválido.' })
  phone?: string;
}
