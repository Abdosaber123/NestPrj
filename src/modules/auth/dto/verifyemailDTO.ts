import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator"

export class verifyEmailDTO{
    @IsString()
    @MaxLength(5)
    @IsNotEmpty()
    @MinLength(4)
    otp:string
    @IsString()
    @IsEmail()
    @IsNotEmpty()
    email:string
}