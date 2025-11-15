import { Model, MongooseUpdateQueryOptions, ProjectionType, QueryOptions, RootFilterQuery, UpdateQuery } from "mongoose";

export abstract class AbstractRiposotry<T> {
    constructor(private readonly model:Model<T>){}
    
    public async create(item: Partial<T>){
        const doc =new this.model(item)
        return await doc.save()
    }
    public async findAll(filter:RootFilterQuery<T> , projection?:ProjectionType<T> , option?:QueryOptions<T>){
        return await this.model.find(filter , projection , option)
    }
   public async exits(filter:RootFilterQuery<T> , projection?:ProjectionType<T> , option?:QueryOptions<T>){
        return await this.model.findOne(filter , projection , option)
    }
    public async update(filter:RootFilterQuery<T> , update:UpdateQuery<T> , option?:MongooseUpdateQueryOptions<T>){
        return await this.model.updateOne(filter,update,option)
    }
     public async updateOne(filter:RootFilterQuery<T> , update:UpdateQuery<T> , option?:QueryOptions<T>){
        return await this.model.findByIdAndUpdate(filter,update,option)
    }
}