import { IsNotEmpty, IsString, MinLength } from "class-validator";

export class CreateCatogryDto {
    @IsString()
    @IsNotEmpty()
    @MinLength(2)
    name:string
    logo:object
}
