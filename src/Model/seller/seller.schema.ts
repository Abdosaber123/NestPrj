import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";

@Schema({ discriminatorKey: "role", timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } })
export class Seller {
    readonly _id:Types.ObjectId
    userName: String
    email: String
    password: String
    @Prop({type:String , required:true})
    whatsLink:String
}
export const sellerSchema = SchemaFactory.createForClass(Seller)