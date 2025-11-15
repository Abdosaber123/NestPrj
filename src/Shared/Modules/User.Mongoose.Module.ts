import { UserRipo } from "@Model/common/user.ripo";
import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { AdminRepo } from "src/Model/Admin/AdminRipo";
import { Admin, adminSchema } from "src/Model/Admin/AdminSchema";
import { User, userSchema } from "src/Model/common/user.schema";
import { CustomerRipo } from "src/Model/Customer/Customer.Ripo";
import { Customer, customerSchema } from "src/Model/Customer/Customer.Schema";
import { Seller, sellerSchema } from "src/Model/seller/seller.schema";
import { SelleryRipo } from "src/Model/seller/SellerRipo";

@Module({
    imports:[
        MongooseModule.forFeature([{name:User.name , schema:userSchema , discriminators:[
            {name:Seller.name,schema:sellerSchema},
            {name:Admin.name,schema:adminSchema},
            {name:Customer.name,schema:customerSchema}
        ]}])
    ],
    controllers:[],
    providers:[SelleryRipo , AdminRepo , CustomerRipo,UserRipo],
    exports:[SelleryRipo , AdminRepo , CustomerRipo,UserRipo]
})
export class UserMongooseModule {}