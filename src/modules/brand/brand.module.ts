import { Module } from '@nestjs/common';
import { BrandService } from './brand.service';
import { BrandController } from './brand.controller';
import { BrandFactoryService } from './Factory';
import { BrandRipo } from '@Model/brand/brandRipo';
import { MongooseModule } from '@nestjs/mongoose';
import { Brand } from './entities/brand.entity';
import { brandSchema } from '@Model/brand/brand.schema';
import { JwtService } from '@nestjs/jwt';
import { UserMongooseModule } from '@Shared/Modules/User.Mongoose.Module';

@Module({
  imports: [UserMongooseModule,
    MongooseModule.forFeature([{ name: Brand.name, schema: brandSchema }])],
  controllers: [BrandController],
  providers: [BrandService, BrandFactoryService, BrandRipo, JwtService],
  exports: [BrandService, BrandFactoryService, BrandRipo, JwtService],
})
export class BrandModule { }
