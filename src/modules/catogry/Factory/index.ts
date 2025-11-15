import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateCatogryDto } from "../dto/create-catogry.dto";
import { Category } from "../entities/catogry.entity";
import slugify from "slugify";
import { UpdateCatogryDto } from "../dto/update-catogry.dto";
import { CategoryRipo } from "@Model/category/categoryRipo";

@Injectable()
export class FactoryServiceCategory {
    constructor(private readonly categoryRipo: CategoryRipo) { }
    create(createCatogryDto: CreateCatogryDto, user: any) {
        const category = new Category()
        category.name = createCatogryDto.name
        category.createdBy = user._id
        category.logo = createCatogryDto.logo
        category.slug = slugify(createCatogryDto.name, {
            lower: true,
            trim: true,
            replacement: '-'
        })

        return category
    }
    async updateCategory(updateCatogryDto: UpdateCatogryDto, id: any, user: any) {
        const categorExists = await this.categoryRipo.exits({ _id: id })
        if (!categorExists) throw new NotFoundException("Not Found Gategory")
        const category = new Category()
        category.name = updateCatogryDto.name || categorExists.name
        category.logo = updateCatogryDto.logo || categorExists.logo
        category.slug = slugify(updateCatogryDto.name || categorExists.name, {
            lower: true,
            trim: true,
            replacement: '-'
        })
        category.updatedBy = user._id
        return category

    }
}