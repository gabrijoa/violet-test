import { IsString, IsOptional, IsBooleanString } from 'class-validator';

export class QueryAgricultorDto {
    // querys utilizadas para procurar principais infos do CRUD
  @IsOptional()
  @IsString()
  fullName?: string;

  @IsOptional()
  @IsString()
  cpf?: string;

  @IsOptional()
  @IsBooleanString() 
  active?: string;
}