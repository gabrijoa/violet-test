import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Agricultor, AgricultorSchema } from './schemas/agricultor.schema'
import { AgricultoresService } from './agricultores.service';
import { AgricultoresController } from './agricultores.controller';

@Module({
    imports: [
        MongooseModule.forFeature([{ name: Agricultor.name, schema: AgricultorSchema }]),
    ],
    providers: [AgricultoresService],
    controllers: [AgricultoresController]
})
export class AgricultoresModule {}
