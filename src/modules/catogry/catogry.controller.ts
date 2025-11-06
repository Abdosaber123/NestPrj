import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CatogryService } from './catogry.service';
import { CreateCatogryDto } from './dto/create-catogry.dto';
import { UpdateCatogryDto } from './dto/update-catogry.dto';

@Controller('catogry')
export class CatogryController {
  constructor(private readonly catogryService: CatogryService) {}

  @Post()
  create(@Body() createCatogryDto: CreateCatogryDto) {
    return this.catogryService.create(createCatogryDto);
  }

  @Get()
  findAll() {
    return this.catogryService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.catogryService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCatogryDto: UpdateCatogryDto) {
    return this.catogryService.update(+id, updateCatogryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.catogryService.remove(+id);
  }
}
