import slugify from "slugify";
import { CreateProductDto } from "../dto/create-product.dto";
import { Product } from "../entities/product.entity";
import { Types } from 'mongoose';

export class ProductFactoryService {
    create(createProductDTO: CreateProductDto, user: any) {
        const product = new Product()
        product.name = createProductDTO.name
        product.slug = slugify(createProductDTO.name)
        product.description = createProductDTO.description
        product.price = createProductDTO.price
        product.brandId = new Types.ObjectId (createProductDTO.brandId)
        product.categoryId = new Types.ObjectId( createProductDTO.categoryId)
        product.createdBy = user._id
        product.updatedBy = user._id
        product.discountAmount = createProductDTO.discountAmount
        product.discountType = createProductDTO.discountType
        product.sizes = createProductDTO.size
        product.sold = 0
        product.stock = createProductDTO.stock
        product.colors = createProductDTO.colors
        return product
    }
}