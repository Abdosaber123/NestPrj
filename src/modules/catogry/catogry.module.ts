import { Module } from '@nestjs/common';
import { CatogryService } from './catogry.service';
import { CatogryController } from './catogry.controller';
import { CategoryRipo } from '@Model/category/categoryRipo';
import { MongooseModule, Schema } from '@nestjs/mongoose';
import { Category, categorySchema } from '@Model/category/category.schema';
import { FactoryServiceCategory } from './Factory';
import { UserMongooseModule } from '@Shared/Modules/User.Mongoose.Module';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports:[UserMongooseModule,
    MongooseModule.forFeature([
    {name:Category.name ,schema:categorySchema}
  ])],
  controllers: [CatogryController],
  providers: [CatogryService,CategoryRipo,FactoryServiceCategory,JwtService],
  exports:[CatogryService,CategoryRipo,FactoryServiceCategory,JwtService]
})
export class CatogryModule {}
