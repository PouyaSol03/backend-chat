import { Controller, Post, Body } from '@nestjs/common';
import { OtpService } from './otp.service';

@Controller('otp')
export class OtpController {
  constructor(private readonly otpService: OtpService) {}

  @Post('send')
  async sendOtp(@Body('phoneNumber') phoneNumber: string) {
    return this.otpService.sendOtp(phoneNumber);
  }

  @Post('verify')
  async verifyOtp(@Body() body: { phoneNumber: string, otpCode: string }) {
    return this.otpService.verifyOtp(body.phoneNumber, body.otpCode);
  }
}
