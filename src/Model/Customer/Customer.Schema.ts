import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";


@Schema({discriminatorKey:'role' , timestamps:true , toJSON:{virtuals:true} , toObject:{virtuals:true}})
export class Customer {
    userName:string
    email:string
    password:string
    @Prop({type:Date})
    dob:Date
    otp:string
    expireOtp:Date
    isVerifyed:boolean
}
export const customerSchema = SchemaFactory.createForClass(Customer)