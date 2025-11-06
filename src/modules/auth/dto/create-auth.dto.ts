import { Transform } from "class-transformer"
import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator"

export class RegisterDTO {
    @IsString()
    @IsNotEmpty()
    @MinLength(2)
    userName:string
    @IsEmail()
    @IsNotEmpty()
    email:string
    @IsString()
    @IsNotEmpty()
    @MinLength(5)
    password:string
    @Transform(({value})=>{
        return new Date(value)
    })
    dob:Date
}
