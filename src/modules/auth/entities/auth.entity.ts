import { Types } from "mongoose"

export class Custommer {
    readonly _id : Types.ObjectId
    userName:string
    email:string
    password:string
    dob:Date
    otp:string
    expireOtp:Date
    isVerifyed:boolean

}
