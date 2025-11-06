import { Injectable } from '@nestjs/common';
import { CreateCatogryDto } from './dto/create-catogry.dto';
import { UpdateCatogryDto } from './dto/update-catogry.dto';

@Injectable()
export class CatogryService {
  create(createCatogryDto: CreateCatogryDto) {
    return 'This action adds a new catogry';
  }

  findAll() {
    return `This action returns all catogry`;
  }

  findOne(id: number) {
    return `This action returns a #${id} catogry`;
  }

  update(id: number, updateCatogryDto: UpdateCatogryDto) {
    return `This action updates a #${id} catogry`;
  }

  remove(id: number) {
    return `This action removes a #${id} catogry`;
  }
}
