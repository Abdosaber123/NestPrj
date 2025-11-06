import { IsEmail, IsNotEmpty, IsString, MaxLength } from "class-validator"

export class forgetPasswordDTO {
    @IsEmail()
    @IsNotEmpty()
    @IsString()
    email:string
    @IsString()
    @IsNotEmpty()
    @MaxLength(5)

    otp:string
    password:string
}