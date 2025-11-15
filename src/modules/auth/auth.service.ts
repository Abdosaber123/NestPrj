import { Body, ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { CustomerRipo } from 'src/Model/Customer/Customer.Ripo';
import { RegisterDTO } from './dto/create-auth.dto';
import { Custommer } from './entities/auth.entity';
import { sendEmail } from 'src/helpers/sendEmail';
import { loginDTO, verifyDTO } from './dto/loginDTO';
import * as bcrypt from "bcrypt"

import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { verifyEmailDTO } from './dto/verifyemailDTO';
import { genrateOTP } from 'src/helpers/genrateOtp';
import { forgetPasswordDTO } from './dto/forgetPasswrdDTO';
import { UserRipo } from '@Model/common/user.ripo';

@Injectable()
export class AuthService {
  constructor(
    private readonly customerRipo: CustomerRipo,
    private readonly userRipo: UserRipo,
    private readonly config: ConfigService,
    private readonly jwb: JwtService
  ) { }
  async register(custommer: Custommer) {
    const custommerExits = await this.customerRipo.exits({ email: custommer.email })
    if (custommerExits) throw new ConflictException("Al ready user Exists");
    const createdCustommer = await this.customerRipo.create(custommer)
    await sendEmail({
      to: custommer.email,
      subject: "Confirm your Email",
      html: `<h1>Your otp ${custommer.otp}</h1>`
    })
    const { password, otp, expireOtp, ...customerObj } = JSON.parse(JSON.stringify(createdCustommer))
    return customerObj as Custommer
  }
  async verifyEmail(verifyEmailDTO: verifyEmailDTO) {
    const custommerExits = await this.customerRipo.exits({
      email: verifyEmailDTO.email, otp: verifyEmailDTO.otp,
      expireOtp: { $gte: Date.now() }
    })
    if (!custommerExits) throw new UnauthorizedException("Not Valid");
    const customer = await this.customerRipo.update({ email: verifyEmailDTO.email }, { otp: "", expireOtp: "", isVerifyed: true })
    return customer
  }
  async resendOTP(@Body() verifyDTO: verifyDTO) {
    const custommerExits = await this.customerRipo.exits({ email: verifyDTO.email })
    if (!custommerExits) throw new UnauthorizedException("Your email Not Found");
    const otp = genrateOTP()
    const expireOtp = Date.now() + 5 * 60 * 1000 as unknown as Date
    await sendEmail({ to: verifyDTO.email, subject: "Resend-otp", html: `<h1>Done Re-Send OTP ${otp}</h1>` })
    const custommerOtp = await this.customerRipo.update({ email: verifyDTO.email }, { otp, expireOtp })
    return custommerOtp;
  }
  async login(loginDTO: loginDTO) {
    const custommerExits = await this.userRipo.exits({ email: loginDTO.email })
    const match = await bcrypt.compare(loginDTO.password, custommerExits?.password || "dd")
    if (!custommerExits) throw new UnauthorizedException("Not Valid")
    if (!match) throw new UnauthorizedException("Not Valid");
    if (custommerExits.isVerifyed == false) throw new UnauthorizedException("Check your verify account")
    const token = this.jwb.sign({ _id: custommerExits._id, role: 'customer', email: custommerExits.email },
      { secret: this.config.get('Access').JWB_SECRET, expiresIn: "1d" })
    return token
  }
  async forgetPassword(forgetPasswordDTO: forgetPasswordDTO) {
    const custommerExits = await this.customerRipo.exits({ email: forgetPasswordDTO.email })
    if(!custommerExits) throw new NotFoundException(" Not Found");
    if(forgetPasswordDTO.otp !=custommerExits.otp )
      throw new NotFoundException("Check your OTP!");
    const newPassword = bcrypt.hashSync(forgetPasswordDTO.password,10)
    const user = await this.customerRipo.update({email:forgetPasswordDTO.email} , {password:newPassword , otp:"" , expireOtp:""})
    return user
  }
  googleLogin(req) {
    if (!req.user) {
      return 'No user from google'
    }
    return {
      message: 'User Info from Google',
      user: req.user
    }
  }
  hello() {
    return "Hello"
  }

}
