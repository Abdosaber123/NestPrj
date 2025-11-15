import { Controller, Get, Post, Body, Patch, Param, Delete, Put, Query } from '@nestjs/common';
import { BrandService } from './brand.service';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { BrandFactoryService } from './Factory';
import { User } from '@common/decorator/user.decorator';
import { Auth } from '@common/decorator/Auth.decorator';
import { MESSAGE } from '@common/constant/message';

@Controller('brand')
@Auth(['Admin'])
export class BrandController {
  constructor(private readonly brandService: BrandService, private readonly brandFactoryService: BrandFactoryService) { }

  @Post()
  async create(@Body() createBrandDto: CreateBrandDto, @User() user: any) {
    const brand = this.brandFactoryService.create(createBrandDto, user)
    const createdBrand = await this.brandService.create(brand)
    return { message: MESSAGE.Brand.created, success: true, data: createdBrand }
  }

  @Get()
  async findAll(@Query() query: any) {
    const brand = await this.brandService.findAll(query);
    return { message: "Done", success: true, data: brand }

  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const brand = await this.brandService.findOne(id);
    return { message: "Done", Success: true, data: brand }
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateBrandDto: UpdateBrandDto, @User() user: any) {
    const brand = await this.brandFactoryService.update(updateBrandDto, id, user)
    const updated =await this.brandService.update(id, brand)
    return { message:"Done" , data:updated }
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.brandService.remove(+id);
  }
}
