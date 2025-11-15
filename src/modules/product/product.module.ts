import { Module } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { ProductFactoryService } from './Factory';
import { JwtService } from '@nestjs/jwt';
import { UserMongooseModule } from '@Shared/Modules/User.Mongoose.Module';
import { MongooseModule } from '@nestjs/mongoose';
import { Product, productSchema } from '@Model/product/product.schema';
import { CatogryModule } from '@modules/catogry/catogry.module';
import { BrandModule } from '@modules/brand/brand.module';
import { ProductRipo } from '@Model/product/product.ripo';

@Module({
  imports:[UserMongooseModule ,
    MongooseModule.forFeature([
      {name:Product.name , schema:productSchema}
    ]),
    CatogryModule,
    BrandModule
  ],
  controllers: [ProductController],
  providers: [ProductService,ProductFactoryService,JwtService , ProductRipo],
  
})
export class ProductModule {}
