import { Model } from "mongoose";
import { AbstractRiposotry } from "../abstract.model";
import { Admin } from "./AdminSchema";
import { InjectModel } from "@nestjs/mongoose";
import { Injectable } from "@nestjs/common";
@Injectable()
export class AdminRepo extends AbstractRiposotry<Admin>{
    constructor(@InjectModel(Admin.name) private readonly adminModel:Model<Admin>){
        super(adminModel)
    }
}