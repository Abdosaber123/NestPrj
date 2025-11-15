import { AbstractRiposotry } from "@Model/abstract.model";
import { Brand } from "./brand.schema";
import { Model } from "mongoose";
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
@Injectable()
export class BrandRipo extends AbstractRiposotry<Brand>{
    constructor(@InjectModel(Brand.name) private readonly brandModel:Model<Brand> ){
        super(brandModel)
    }
}