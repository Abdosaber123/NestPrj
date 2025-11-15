import slugify from "slugify";
import { CreateBrandDto } from "../dto/create-brand.dto";
import { Brand } from "../entities/brand.entity";
import { ConflictException, Injectable } from "@nestjs/common";
import { UpdateBrandDto } from "../dto/update-brand.dto";
import { BrandRipo } from "@Model/brand/brandRipo";
import { MESSAGE } from "@common/constant/message";
@Injectable()
export class BrandFactoryService {
    constructor(private readonly brandRipo: BrandRipo) { }
    create(createBrandDTO: CreateBrandDto, user: any) {
        const brand = new Brand()
        brand.name = createBrandDTO.name
        brand.slug = slugify(createBrandDTO.name)
        brand.createdBy = user._id
        brand.updatedBy = user._id
        brand.logo = createBrandDTO.logo
        return brand
    }
    async update(updateBrandDto: UpdateBrandDto , id:any , user:any) {
        const brandExits = await this.brandRipo.exits({ _id:id })
        if (!brandExits) throw new ConflictException(MESSAGE.Brand.alreadyExits)
        const brand = new Brand()
        brand.name = updateBrandDto.name || brandExits.name
        brand.slug = slugify(updateBrandDto.name ||brandExits.slug)
        brand.updatedBy = user._id
        brand.logo = updateBrandDto.logo ||brandExits.logo
        return brand
    }
}