import { Injectable } from "@nestjs/common";
import { AbstractRiposotry } from "../abstract.model";
import { Customer } from "./Customer.Schema";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
@Injectable()
export class CustomerRipo extends AbstractRiposotry<Customer>{

    constructor(@InjectModel(Customer.name) private readonly customerModel:Model<Customer>){
        super(customerModel)
    }
}