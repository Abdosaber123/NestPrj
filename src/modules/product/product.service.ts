import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
import { CatogryService } from '@modules/catogry/catogry.service';
import { BrandService } from '@modules/brand/brand.service';
import { ProductRipo } from '@Model/product/product.ripo';
import { MESSAGE } from '@common/constant/message';
import { Types } from 'mongoose';

@Injectable()
export class ProductService {
  constructor(
    private readonly catogryService: CatogryService,
    private readonly brandService: BrandService,
    private readonly productRipo: ProductRipo
  ) { }
  async create(product: Product , user:any) {
    await this.catogryService.findOne(product.categoryId as unknown as string)
    await this.brandService.findOne(product.brandId as unknown as string)
    const productExits = await this.productRipo.exits({
       slug: product.slug ,
       $or:[{createdBy:user._id} , {updatedBy:user._id}]
      })
      if(productExits){
      return await this.update(productExits._id , product)
      }

    const productCreated = this.productRipo.create(product)
    return productCreated
  }

  findAll() {
    return `This action returns all product`;
  }

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  async update(id: string | Types.ObjectId, product: Product) {
    const productExits = await this.productRipo.exits({ _id: id })
    if (!productExits) throw new NotFoundException(MESSAGE.Product.notFound);
    product.stock += productExits.stock
    const colors = new Set<string>(productExits.colors)
    for (const color of productExits.colors) {
      colors.add(color)
    }
    productExits.colors = Array.from(colors)
    const sizes = new Set<string>(productExits.sizes)
    for (const size of productExits.sizes) {
      sizes.add(size)
    }
    productExits.sizes = Array.from(sizes)
    return await this.productRipo.updateOne({ _id: id }, product, { new: true })
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}
