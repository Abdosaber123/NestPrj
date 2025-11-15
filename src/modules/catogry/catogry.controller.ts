import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Put, Query } from '@nestjs/common';
import { CatogryService } from './catogry.service';
import { CreateCatogryDto } from './dto/create-catogry.dto';
import { UpdateCatogryDto } from './dto/update-catogry.dto';
import { User } from '@common/decorator/user.decorator';
import { FactoryServiceCategory } from './Factory';
import { Auth } from '@common/decorator/Auth.decorator';



@Controller('catogry')
@Auth(['Admin'])
export class CatogryController {
  constructor(private readonly catogryService: CatogryService, private readonly factoryServiceCategory: FactoryServiceCategory) { }

  @Post()
  async create(@Body() createCatogryDto: CreateCatogryDto, @User() user: any) {
    const category = this.factoryServiceCategory.create(createCatogryDto, user);
    const createdCategory = await this.catogryService.create(category)
    return { Success: true, data: { createdCategory } }

  }

  @Get()
  async findAll(@Query() query:any) {
    const category = await this.catogryService.findAll(query);
    return {message:'Done' , Success:true , data:category}
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const category = await this.catogryService.findOne(id);
    return {message:"Done" , Success:true , data:category}
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateCatogryDto: UpdateCatogryDto, @User() user:any) {
    const category = await this.factoryServiceCategory.updateCategory(updateCatogryDto, id,user)
    const updatedCategory = await this.catogryService.update(id, category)
    return {
      Succsess:true,message:'Done Updated Category' , data:updatedCategory
    }
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.catogryService.remove(+id);
  }
}
