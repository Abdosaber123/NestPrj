import { Controller, Get, Post, Body, Patch, Param, Delete, UseFilters, NotFoundException, Request, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDTO } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { HttpExceptionFilter } from '@common/Filter/filter.ExiptionError';
import { FactoryAuth } from './Factory';
import { loginDTO, verifyDTO } from './dto/loginDTO';
import { verifyEmailDTO } from './dto/verifyemailDTO';
import { forgetPasswordDTO } from './dto/forgetPasswrdDTO';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
// @UseFilters(HttpExceptionFilter) /// a33mlo 3la klo
export class AuthController {
  constructor(private readonly authService: AuthService, readonly FactoryAuth: FactoryAuth) { }
  @Post('/register')
  // @UseFilters(HttpExceptionFilter) /// a33mlo 3la el create only
  async create(@Body() registerDTO: RegisterDTO) {
    const custommer = this.FactoryAuth.creatCustommer(registerDTO)
    const createdCustommer = await this.authService.register(custommer)
    return { message: "done", success: true, data: { createdCustommer } }
  }
  @Post('/verify-account')
  async verifyAccount(@Body() verifyEmailDTO: verifyEmailDTO) {
    await this.authService.verifyEmail(verifyEmailDTO)
    return { message: "Success VefiFy Your Account", Succsess: true }
  }
  @Post("/resend-otp")
  async resendOtp(@Body() verifyDTO:verifyDTO) {
    await this.authService.resendOTP(verifyDTO)
    return {message:"Done Resend OTP" , Success:true}
  }
  @Post("/login")
  async login(@Body() loginDto: loginDTO) {
    const token = await this.authService.login(loginDto)
    return { message: "done", Succsess: true, data: { token } }
  }
  @Post("/forget-password")
  async forgetPassword(@Body() forgetPasswordDTO:forgetPasswordDTO){
    await this.authService.forgetPassword(forgetPasswordDTO)
    return {message:"Done Success Change password" , Success:true }
  }
  @Get('')
  @UseGuards(AuthGuard('google'))
  async googleAuth(@Req() req) {
    // ده مش بيرجع حاجة، هو بيحوّل المستخدم لصفحة تسجيل الدخول بتاعة Google
  }
  @Get('/google/callback')
  @UseGuards(AuthGuard('google'))
  async googleAuthRedirect(@Req() req) {
   return this.authService.googleLogin(req)
  }

}
