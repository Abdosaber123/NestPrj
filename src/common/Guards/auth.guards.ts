
import { CustomerRipo } from '@Model/Customer/Customer.Ripo';
import { Injectable, CanActivate, ExecutionContext, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { NotFoundError } from 'rxjs';


@Injectable()
export class AuthGuard implements CanActivate {
    constructor(
        private readonly jwbService: JwtService,
        private readonly config: ConfigService,
        private readonly customerRipo: CustomerRipo
    ) { }
   async canActivate(
        context: ExecutionContext,
    ): Promise<boolean>  {
        const request = context.switchToHttp().getRequest();
        const { authorization } = request.headers
        
        
        const payload = this.jwbService.verify<{ _id: string, role: string, email: string }>(authorization, { secret: this.config.get("Access").JWB_SECRET })
        const customerExits = await this.customerRipo.exits({ _id: payload._id })
        if(!customerExits) throw new NotFoundException("user not found");
        request.user = customerExits
        return true
    }
}
