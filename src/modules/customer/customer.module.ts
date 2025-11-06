import { Module } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CustomerController } from './customer.controller';
import { AuthGuard } from '@common/Guards/auth.guards';
import { UserMongooseModule } from '@Shared/Modules/User.Mongoose.Module';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports:[UserMongooseModule],
  controllers: [CustomerController],
  providers: [CustomerService , AuthGuard , JwtService],
})
export class CustomerModule {}
