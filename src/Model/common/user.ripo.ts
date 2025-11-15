import { AbstractRiposotry } from "@Model/abstract.model"
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { Injectable } from "@nestjs/common";
import { User } from "./user.schema";
@Injectable()
export class UserRipo extends AbstractRiposotry<User>{
    constructor(@InjectModel(User.name) private readonly userModel:Model<User>){
        super(userModel)
    }
}