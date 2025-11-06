import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";

@Schema({timestamps:true ,toJSON:{virtuals:true} , toObject:{virtuals:true},discriminatorKey:'role'})
export class Admin {
    readonly _id:Types.ObjectId
    userName:String
    email:String
    password:String
}
export const adminSchema = SchemaFactory.createForClass(Admin)