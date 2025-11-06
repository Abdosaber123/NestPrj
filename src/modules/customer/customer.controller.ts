import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { AuthGuard } from '@common/Guards/auth.guards';
import { Roles } from '@common/decorator/roles.decorator';
import { RolesGuard } from '@common/Guards/roles.guards';
import { Public } from '@common/decorator/public.decorator';


@Controller('customer')
@UseGuards(AuthGuard , RolesGuard)
 @Roles(['Admin'])
export class CustomerController {
  constructor(private readonly customerService: CustomerService) {}
 @Get()
@Public()
 getUser(@Request() req:any){
  return {message:"Done" , data:{user:req.user}}
 }
}
