import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { Brand } from './entities/brand.entity';
import { BrandRipo } from '@Model/brand/brandRipo';
import { MESSAGE } from '@common/constant/message';

@Injectable()
export class BrandService {
  constructor(private readonly brandRipo:BrandRipo){}
  async create(brand:Brand ) {
    const brandExits= await this.brandRipo.exits({slug:brand.slug})
    if(brandExits) throw new ConflictException(MESSAGE.Brand.alreadyExits);
    return this.brandRipo.create(brand)
  }

  async findAll(query:any) {
    const brand = await this.brandRipo.findAll({query} , {} ,{
      limit:query.limit ,skip:query.page * (query.limit -1)
    })
    return brand
  }

  async findOne(id: string) {
    // const brandExits = await this.brandRipo.exits({id:id} , {} ,{populate:[
    //   {path:"createdBy"} , {path:"updatedBy"}
    // ]})
    
    const brandExits = await this.brandRipo.exits({_id:id} )
    if(!brandExits) throw new ConflictException(MESSAGE.Brand.notFound);
    return brandExits
  }

  async update(id: string, brand:Brand) {
    const brandExits = await this.brandRipo.exits({slug:brand.slug ,_id:{$ne:id}})
    if(brandExits) throw new ConflictException(MESSAGE.Brand.alreadyExits);
    return await this.brandRipo.updateOne({_id:id} , brand , {new:true})
  
  }

  remove(id: number) {
    return `This action removes a #${id} brand`;
  }
}
