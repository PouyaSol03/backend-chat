import { Injectable, BadRequestException } from '@nestjs/common';
import { OtpService } from '../otp/otp.service';  // Inject OTP Service
import { UserService } from '../user/user.service';  // Inject UserService
import { CreateUserDto } from '../user/dto/create-user.dto';  // CreateUser DTO

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly otpService: OtpService,
  ) {}

  // Send OTP to the phone number
  async sendOtp(phoneNumber: string) {
    try {
      // Send OTP via MessageWay
      await this.otpService.sendOtp(phoneNumber);  // Send OTP via your OTP service
      return { message: 'OTP sent successfully' };
    } catch (error) {
      throw new BadRequestException('Failed to send OTP');
    }
  }

  // Verify OTP and register/login user
  async authenticate(dto: CreateUserDto | { phoneNumber: string; otpCode: string }) {
    const { phoneNumber, otpCode } = dto;

    let user = await this.userService.findByPhoneNumber(phoneNumber);

    if (!user) {
      const createUserDto = dto as CreateUserDto;  // Cast to CreateUserDto
      user = await this.userService.createUser(createUserDto);
    }

    // Verify OTP
    const otpValid = await this.otpService.verifyOtp(phoneNumber, otpCode);
    if (!otpValid) {
      throw new BadRequestException('Invalid OTP');
    }

    return {
      message: 'User logged in successfully or registered',
      user,
    };
  }
}
