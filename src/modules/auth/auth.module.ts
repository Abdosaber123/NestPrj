import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserMongooseModule } from '@Shared/Modules/User.Mongoose.Module';
import { FactoryAuth } from './Factory';
import { JwtService } from '@nestjs/jwt';
import { GoogleStrategy } from './strategies/google.strategy';


@Module({
  imports: [ UserMongooseModule],
  controllers: [AuthController],
  providers: [AuthService , FactoryAuth , JwtService,GoogleStrategy], // ,{provide:APP_FILTER,useClass:HttpExceptionFilter} // lw hst5dmo fe el module da bs
})
export class AuthModule { }
