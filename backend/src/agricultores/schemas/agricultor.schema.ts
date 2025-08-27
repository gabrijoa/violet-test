import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AgricultorDocument = HydratedDocument<Agricultor>;

@Schema({ timestamps: true })
export class Agricultor {
  @Prop({
    type: String,
    required: [true, 'O nome completo é obrigatório.'],
    trim: true,
  })
  fullName: string;

  @Prop({
    type: String,
    required: [true, 'O CPF é obrigatório.'],
    //NR2 - cpf único.
    unique: true,
    //NR4 - CPF Imutável
    immutable: true,
  })
  cpf: string;

  @Prop({
    type: Date,
    required: false,
  })
  birthDate?: Date;

  @Prop({
    type: String,
    required: false,
  })
  phone?: string;

  @Prop({
    type: Boolean,
    required: true,
    default: true,
  })
  active: boolean;
}

export const AgricultorSchema = SchemaFactory.createForClass(Agricultor);

AgricultorSchema.index({ fullName: 'text', cpf: 'text' });