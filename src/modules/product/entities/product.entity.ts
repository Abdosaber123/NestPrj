import { DiscountType } from "@Model/product/product.schema"
import { Types } from "mongoose"

export class Product {
    readonly _id: Types.ObjectId
    name: string
    slug: string
    description: string
    categoryId: Types.ObjectId
    brandId: Types.ObjectId
    createdBy: Types.ObjectId
    updatedBy: Types.ObjectId
    price: number
    discountAmount: number
    discountType: DiscountType
    stock: number
    sold: number
    colors: string[]
    sizes: string[]
}
