import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCatogryDto } from './dto/create-catogry.dto';
import { UpdateCatogryDto } from './dto/update-catogry.dto';
import { CategoryRipo } from '@Model/category/categoryRipo';
import { Category } from './entities/catogry.entity';

@Injectable()
export class CatogryService {
  constructor(private readonly categoryRipo: CategoryRipo) { }
  async create(category: Category) {
    const categortExists = await this.categoryRipo.exits({ slug: category.slug })
    if (categortExists) throw new ConflictException("Slug is Exists");
    return await this.categoryRipo.create(category)
  }
  async findAll(query:any) {
    const category = await this.categoryRipo.findAll({query} , {} ,{
      limit:query.limit ,skip:query.page * (query.limit -1)
    })
    return category
  }

  async findOne(id: string) {
    const category = await this.categoryRipo.exits({_id :id} , {},{
      populate:[{path:"updatedBy"},{path:"createdBy"} ]
    })
    if(!category) throw new NotFoundException("category not found");
    return category
  }

  async update(id: string, category: Category) {
    const categoryExists = await this.categoryRipo.exits({
       slug: category.slug,
      _id:{$ne:id}
      })
    if(categoryExists) throw new ConflictException("Category is AlReady Exists");
   return await this.categoryRipo.updateOne({_id:id},category , {new:true})
  }

  remove(id: number) {
    return `This action removes a #${id} catogry`;
  }
}
