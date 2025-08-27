import {
  ConflictException,
  Injectable,
  BadRequestException,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Agricultor } from './schemas/agricultor.schema';
import { CreateAgricultorDto } from './dto/create-agricultor.dto';
import { cpf as cpfValidator } from 'cpf-cnpj-validator';
import { QueryAgricultorDto } from './dto/query-agricultor.dto';
import { updateAgricultorDto } from './dto/update-agricultor.dto';

@Injectable()
export class AgricultoresService {
  constructor(
    @InjectModel(Agricultor.name) private agricultorModel: Model<Agricultor>,
  ) {}

  async create(createAgricultorDto: CreateAgricultorDto): Promise<Agricultor> {
    // RN3 - Validação de CPF
    if (!cpfValidator.isValid(createAgricultorDto.cpf)) {
      throw new BadRequestException('O CPF informado é inválido.');
    }

    try {
      const createdAgricultor = new this.agricultorModel(createAgricultorDto);
      //RN1 - criação do agricultor
      return await createdAgricultor.save();
    } catch (error) {
      // RN2 - Tratamento de CPF Único
      // 11000 = chave duplicada (MongoDB)
      if (error.code === 11000) {
        throw new ConflictException('O CPF informado já está cadastrado.');
      }
      throw error;
    }
  }

  // RN6 - Listagem dos agricultores
  async findAll(queryDto: QueryAgricultorDto): Promise<Agricultor[]> {
    const filter: any = {};

    if (queryDto.fullName) {
      filter.fullName = { $regex: new RegExp(queryDto.fullName, 'i') };
    }
    if (queryDto.cpf) {
      filter.cpf = queryDto.cpf;
    }
    if (queryDto.active) {
      filter.active = queryDto.active === 'true';
    }

    return this.agricultorModel.find(filter).exec();
  }

  async findOne(id: string): Promise<Agricultor> {
    const agricultor = await this.agricultorModel.findById(id).exec();
    if (!agricultor) {
      throw new NotFoundException(
        `Agricultor com o ID "${id}" não encontrado.`,
      );
    }
    return agricultor;
  }

  async update(
    id: string,
    updateAgricultorDto: updateAgricultorDto,
    //NR4 - permitir atualização, exceto o CPF.
  ): Promise<Agricultor> {
    const updatedAgricultor = await this.agricultorModel
      .findByIdAndUpdate(id, updateAgricultorDto, { new: true })
      .exec();

    if (!updatedAgricultor) {
      throw new NotFoundException(`Agricultor com o ID "${id} não encontrado.`);
    }
    return updatedAgricultor;
  }

  async remove(id: string): Promise<void> {
    // RN5 - deletar agricultor caso não esteja ativo
    const agricultor = await this.findOne(id);

    if (agricultor.active) {
      throw new ForbiddenException(
        'Exclusão não permitida: o agricultor está ativo.',
      );
    }

    await this.agricultorModel.findByIdAndDelete(id).exec();
  }
}
