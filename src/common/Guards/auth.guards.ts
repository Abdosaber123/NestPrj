
import { Public } from '@common/decorator/public.decorator';
import { UserRipo } from '@Model/common/user.ripo';
import { CustomerRipo } from '@Model/Customer/Customer.Ripo';
import { Injectable, CanActivate, ExecutionContext, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { NotFoundError } from 'rxjs';


@Injectable()
export class AuthGuard implements CanActivate {
    constructor(
        private readonly jwbService: JwtService,
        private readonly config: ConfigService,
        private readonly userRipo: UserRipo,
        private readonly reflector: Reflector
    ) { }
    async canActivate(
        context: ExecutionContext,
    ): Promise<boolean> {
        try {
            const publicVal = this.reflector.get("PUBLIC", context.getHandler())
            if (publicVal) return true;
            const request = context.switchToHttp().getRequest();
            const { authorization } = request.headers
            const payload = this.jwbService.verify<{ _id: string, role: string, email: string }>(authorization, { secret: this.config.get("Access").JWB_SECRET })
            const customerExits = await this.userRipo.exits({ _id: payload._id })
            if (!customerExits) throw new NotFoundException("user not found");
            request.user = customerExits
            return true
        } catch (error) {
            throw new UnauthorizedException(error.message)
        }
    } 
}
