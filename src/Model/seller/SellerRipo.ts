import { Model } from "mongoose";
import { AbstractRiposotry } from "../abstract.model";
import { Seller } from "./seller.schema";
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";

@Injectable()
export class SelleryRipo extends AbstractRiposotry<Seller>{
    constructor(@InjectModel(Seller.name) private readonly sellerModel:Model<Seller>){
        super(sellerModel)
    }
}