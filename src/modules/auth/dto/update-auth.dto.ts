import { PartialType } from '@nestjs/mapped-types';
import { RegisterDTO } from './create-auth.dto';


export class UpdateAuthDto extends PartialType(RegisterDTO) {}
