import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Query,
  Put,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AgricultoresService } from './agricultores.service';
import { CreateAgricultorDto } from './dto/create-agricultor.dto';
import { updateAgricultorDto } from './dto/update-agricultor.dto';
import { QueryAgricultorDto } from './dto/query-agricultor.dto';

@Controller('agricultores') // rota '/agricultores'
export class AgricultoresController {
  constructor(private readonly agricultoresService: AgricultoresService) {}

  @Post() // Rota: POST /agricultores
  create(@Body() createAgricultorDto: CreateAgricultorDto) {
    // O @Body() captura o corpo da requisição e o NestJS valida automaticamente contra o DTO
    return this.agricultoresService.create(createAgricultorDto);
  }

  @Get() // Rota: GET /agricultores?fullName=...
  findAll(@Query() queryDto: QueryAgricultorDto) {
    // O @Query() captura os parâmetros da URL e valida contra o DTO
    return this.agricultoresService.findAll(queryDto);
  }

  @Get(':id') // Rota: GET /agricultores/12345
  findOne(@Param('id') id: string) {
    // O @Param('id') captura o parâmetro de rota
    return this.agricultoresService.findOne(id);
  }

  @Put(':id') // Rota: PUT /agricultores/12345
  update(
    @Param('id') id: string,
    @Body() updateAgricultorDto: updateAgricultorDto,
  ) {
    return this.agricultoresService.update(id, updateAgricultorDto);
  }

  @Delete(':id') // Rota: DELETE /agricultores/12345
  @HttpCode(HttpStatus.NO_CONTENT) // Retorna o status 204 No Content, uma boa prática para DELETE
  remove(@Param('id') id: string) {
    return this.agricultoresService.remove(id);
  }
}