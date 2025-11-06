import { genrateOTP } from "src/helpers/genrateOtp";
import { RegisterDTO } from "../dto/create-auth.dto";
import {  Custommer } from "../entities/auth.entity";
import {hashSync} from "bcrypt"
import { Injectable } from "@nestjs/common";
@Injectable()
export class FactoryAuth{
    creatCustommer(registerDTO:RegisterDTO){
        const custommer = new Custommer()
        custommer.userName = registerDTO.userName
        custommer.email = registerDTO.email
        custommer.password = hashSync(registerDTO.password ,10)
        custommer.isVerifyed = false
        custommer.otp = genrateOTP()
        custommer.expireOtp =  Date.now() + 5 * 60 * 1000 as unknown as Date
        custommer.dob = registerDTO.dob
        return custommer
    }
}