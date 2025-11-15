import { DiscountType } from "@Model/product/product.schema"
import { IsArray, IsEnum, IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsString, MinLength } from "class-validator"
import { Types } from "mongoose"

export class CreateProductDto {
    @IsNotEmpty()
    @IsString()
    @MinLength(2)
    name: string
    @IsNotEmpty()
    @IsString()
    @MinLength(2)
    description: string
    @IsNotEmpty()
    @IsMongoId()
    categoryId: Types.ObjectId
    @IsNotEmpty()
    @IsMongoId()
    brandId: Types.ObjectId
    @IsNumber()
    @IsNotEmpty()
    price: number
    @IsNumber()
    @IsOptional()
    discountAmount: number
    @IsString()
    @IsOptional()
    @IsEnum(DiscountType)
    discountType: DiscountType
    @IsNumber()
    @IsOptional()
    stock: number
    @IsArray()
    @IsString({each:true})
    colors: string[]
    @IsArray()
    @IsString({each:true})
    size: string[]
}
