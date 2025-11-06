import { Test, TestingModule } from '@nestjs/testing';
import { CatogryController } from './catogry.controller';
import { CatogryService } from './catogry.service';

describe('CatogryController', () => {
  let controller: CatogryController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CatogryController],
      providers: [CatogryService],
    }).compile();

    controller = module.get<CatogryController>(CatogryController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
