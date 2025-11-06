import { Module } from '@nestjs/common';
import { CatogryService } from './catogry.service';
import { CatogryController } from './catogry.controller';

@Module({
  controllers: [CatogryController],
  providers: [CatogryService],
})
export class CatogryModule {}
