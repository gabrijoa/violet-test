// violet-test/backend/src/app.module.ts

import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AgricultoresModule } from './agricultores/agricultores.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://127.0.0.1:27017/violetdb'),
    AgricultoresModule,
  ],
})
export class AppModule {}