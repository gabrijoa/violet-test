import { Test, TestingModule } from '@nestjs/testing';
import { AgricultoresController } from './agricultores.controller';

describe('AgricultoresController', () => {
  let controller: AgricultoresController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AgricultoresController],
    }).compile();

    controller = module.get<AgricultoresController>(AgricultoresController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
