import { PartialType } from '@nestjs/mapped-types';
import { CreateCatogryDto } from './create-catogry.dto';

export class UpdateCatogryDto extends PartialType(CreateCatogryDto) {}
